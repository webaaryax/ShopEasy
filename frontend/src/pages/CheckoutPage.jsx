import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, MapPin, Truck } from "lucide-react";

import Breadcrumbs from "../components/products/Breadcrumbs";
import BillingAddressForm from "../components/checkout/BillingAddressForm";
import ShippingAddressForm from "../components/checkout/ShippingAddressForm";
import DeliveryMethodSelector from "../components/checkout/DeliveryMethodSelector";
import PaymentMethodSelector from "../components/checkout/PaymentMethodSelector";
import OrderSummary from "../components/checkout/OrderSummary";
import ConfirmOrderButton from "../components/checkout/ConfirmOrderButton";

import { useCart } from "../context/CartContext";
import { loadRazorpayScript } from "../utils/loadRazorpay";
import { createOrderApi } from "../services/orderApi";
import {
  createRazorpayOrderApi,
  verifyRazorpayPaymentApi,
} from "../services/paymentApi";

const initialAddress = {
  fullName: "",
  email: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
};

const CheckoutPage = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    subtotal,
    discountAmount,
    appliedCoupon,
    clearCart,
  } = useCart();

  const [billingAddress, setBillingAddress] = useState(initialAddress);
  const [shippingAddress, setShippingAddress] = useState(initialAddress);
  const [sameAsBilling, setSameAsBilling] = useState(true);

  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const shippingCost = useMemo(() => {
    return deliveryMethod === "express" ? 99 : 0;
  }, [deliveryMethod]);

  const finalShippingAddress = sameAsBilling ? billingAddress : shippingAddress;

  const finalTotal = useMemo(() => {
    const total = subtotal + shippingCost - discountAmount;
    return total > 0 ? total : 0;
  }, [subtotal, shippingCost, discountAmount]);

  const couponCode = appliedCoupon?.coupon?.code || "";

  const validateAddress = (address, prefix) => {
    const newErrors = {};

    if (!address.fullName.trim()) newErrors[`${prefix}fullName`] = "Full name is required";
    if (!address.email.trim()) newErrors[`${prefix}email`] = "Email is required";
    if (!address.phone.trim()) newErrors[`${prefix}phone`] = "Phone number is required";
    if (!address.addressLine1.trim()) newErrors[`${prefix}addressLine1`] = "Address is required";
    if (!address.city.trim()) newErrors[`${prefix}city`] = "City is required";
    if (!address.state.trim()) newErrors[`${prefix}state`] = "State is required";
    if (!address.postalCode.trim()) newErrors[`${prefix}postalCode`] = "Postal code is required";
    if (!address.country.trim()) newErrors[`${prefix}country`] = "Country is required";

    return newErrors;
  };

  const buildOrderPayload = () => {
    return {
      orderItems: cartItems.map((item) => ({
        product: item._id,
        quantity: item.qty,
      })),
      billingAddress,
      shippingAddress: finalShippingAddress,
      deliveryMethod,
      paymentMethod,
      itemsPrice: subtotal,
      shippingPrice: shippingCost,
      discountPrice: discountAmount,
      totalPrice: finalTotal,
      couponCode,
    };
  };

  const handleCODOrder = async (payload) => {
    const response = await createOrderApi({
      ...payload,
      paymentMethod: "cod",
    });

    if (response?.data?.success) {
      const orderId = response?.data?.order?._id;

      clearCart();

      if (orderId) {
        navigate(`/order-success/${orderId}`);
      } else {
        throw new Error("Order created but order id not found");
      }
    } else {
      throw new Error("Failed to create COD order");
    }
  };

  const handleRazorpayOrder = async (payload) => {
    const isLoaded = await loadRazorpayScript();

    if (!isLoaded) {
      setErrors({
        general: "Razorpay SDK failed to load. Check internet connection.",
      });
      return;
    }

    const { data } = await createRazorpayOrderApi({
      ...payload,
      paymentMethod: "razorpay",
    });

    if (!data?.success || !data?.razorpayOrder?.id) {
      throw new Error("Failed to create Razorpay order");
    }

    const options = {
      key: data.key,
      amount: data.razorpayOrder.amount,
      currency: data.razorpayOrder.currency,
      name: "Your Store",
      description: "Order Payment",
      order_id: data.razorpayOrder.id,

      handler: async function (response) {
        try {
          setLoading(true);
          setErrors({});

          const verifyRes = await verifyRazorpayPaymentApi({
            orderId: data.order._id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });

          if (verifyRes?.data?.success) {
            const orderId = verifyRes?.data?.order?._id;

            clearCart();

            if (orderId) {
              navigate(`/order-success/${orderId}`);
            } else {
              throw new Error("Payment verified but order id not found");
            }
          } else {
            setErrors({
              general: "Payment verification failed",
            });
          }
        } catch (error) {
          setErrors({
            general:
              error?.response?.data?.message ||
              error?.message ||
              "Payment verification failed",
          });
        } finally {
          setLoading(false);
        }
      },

      prefill: {
        name: payload.billingAddress.fullName,
        email: payload.billingAddress.email,
        contact: payload.billingAddress.phone,
      },

      theme: {
        color: "#111827",
      },

      modal: {
        ondismiss: function () {
          setErrors({
            general: "Payment popup closed before completing payment.",
          });
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handlePlaceOrder = async () => {
    if (!cartItems.length) {
      setErrors({ general: "Your cart is empty" });
      return;
    }

    let validationErrors = {
      ...validateAddress(billingAddress, "billing_"),
    };

    if (!sameAsBilling) {
      validationErrors = {
        ...validationErrors,
        ...validateAddress(shippingAddress, "shipping_"),
      };
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      setLoading(true);
      setErrors({});

      const payload = buildOrderPayload();

      if (paymentMethod === "cod") {
        await handleCODOrder(payload);
        return;
      }

      if (paymentMethod === "razorpay") {
        await handleRazorpayOrder(payload);
        return;
      }

      setErrors({ general: "Please select a valid payment method" });
    } catch (error) {
      setErrors({
        general:
          error?.response?.data?.message ||
          error?.message ||
          "Failed to place order",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!cartItems.length) {
    return (
      <div className="min-h-screen bg-gray-50">
        <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
            <p className="mt-3 text-sm text-gray-500">
              Add products to your cart before checkout.
            </p>

            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
            Secure Checkout
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Complete Your Order
          </h1>

          <p className="mt-3 text-base text-gray-600">
            Fill in your address, choose delivery and payment method, then confirm your order.
          </p>

          <div className="mt-6">
            <Breadcrumbs items={[{ label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            {errors.general ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {errors.general}
              </div>
            ) : null}

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-gray-100 p-3">
                  <MapPin className="h-5 w-5 text-gray-700" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Billing Address</h2>
                  <p className="text-sm text-gray-500">Enter your billing information.</p>
                </div>
              </div>

              <BillingAddressForm
                formData={billingAddress}
                setFormData={setBillingAddress}
                errors={errors}
              />
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-gray-100 p-3">
                  <Truck className="h-5 w-5 text-gray-700" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Shipping Address</h2>
                  <p className="text-sm text-gray-500">Choose shipping destination details.</p>
                </div>
              </div>

              <div className="mb-5">
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={sameAsBilling}
                    onChange={(e) => setSameAsBilling(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-gray-400"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Shipping address same as billing
                  </span>
                </label>
              </div>

              {!sameAsBilling ? (
                <ShippingAddressForm
                  formData={shippingAddress}
                  setFormData={setShippingAddress}
                  errors={errors}
                />
              ) : (
                <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                  Billing address will be used as shipping address.
                </div>
              )}
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-gray-100 p-3">
                  <Truck className="h-5 w-5 text-gray-700" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Delivery Method</h2>
                  <p className="text-sm text-gray-500">Select your preferred delivery speed.</p>
                </div>
              </div>

              <DeliveryMethodSelector
                value={deliveryMethod}
                onChange={setDeliveryMethod}
              />
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-gray-100 p-3">
                  <CreditCard className="h-5 w-5 text-gray-700" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
                  <p className="text-sm text-gray-500">Choose how you want to pay.</p>
                </div>
              </div>

              <PaymentMethodSelector
                value={paymentMethod}
                onChange={setPaymentMethod}
              />
            </div>
          </div>

          <div className="space-y-6">
            <OrderSummary
              items={cartItems}
              subtotal={subtotal}
              shipping={shippingCost}
              total={finalTotal}
              deliveryMethod={deliveryMethod}
              paymentMethod={paymentMethod}
            />

            <ConfirmOrderButton
              loading={loading}
              paymentMethod={paymentMethod}
              onClick={handlePlaceOrder}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CheckoutPage;