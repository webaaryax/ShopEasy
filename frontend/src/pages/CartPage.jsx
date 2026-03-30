import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";
import Breadcrumbs from "../components/products/Breadcrumbs";
import CartItemList from "../components/cart/CartItemList";
import CartSummary from "../components/cart/CartSummary";
import PromoCode from "../components/cart/PromoCode";

const CartPage = () => {
  const { cartItems, totalPrice, clearCart } = useCart();

  const [couponData, setCouponData] = useState(null);

  const discountAmount = useMemo(() => {
    return couponData?.discountAmount || 0;
  }, [couponData]);

  const finalTotal = useMemo(() => {
    const total = totalPrice ;
    return total > 0 ? total : 0;
  }, [totalPrice, discountAmount]);

  const handleCouponApplied = (data) => {
    setCouponData(data);
  };

  const handleRemoveCoupon = () => {
    setCouponData(null);
  };

  if (!cartItems.length) {
    return (
      <div className="min-h-screen bg-gray-50">
        <section className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
                Your Shopping Cart
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Cart
              </h1>
            </div>

            <div className="mt-6">
              <Breadcrumbs items={[{ label: "Cart" }]} />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
              <ShoppingBag className="h-10 w-10 text-gray-500" />
            </div>

            <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
            <p className="mt-3 text-sm text-gray-500">
              Looks like you haven’t added any products yet.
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
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
              Your Shopping Cart
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Cart Overview
            </h1>
            <p className="mt-3 text-base text-gray-600">
              Review your items, apply promo code and continue to checkout.
            </p>
          </div>

          <div className="mt-6">
            <Breadcrumbs items={[{ label: "Cart" }]} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            <CartItemList items={cartItems} />

            <div className="flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Continue Shopping
              </Link>

              <button
                type="button"
                onClick={clearCart}
                className="inline-flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100"
              >
                Clear Cart
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <PromoCode
              cartTotal={totalPrice}
              appliedCoupon={couponData}
              onApplied={handleCouponApplied}
              onRemove={handleRemoveCoupon}
            />

          <CartSummary
  itemCount={cartItems.length}
 
  total={totalPrice}
/>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CartPage;