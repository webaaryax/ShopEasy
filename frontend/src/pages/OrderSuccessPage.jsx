import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Breadcrumbs from "../components/products/Breadcrumbs";
import ContinueShoppingButton from "../components/orderSuccess/ContinueShoppingButton";
import CustomerServiceInfo from "../components/orderSuccess/CustomerServiceInfo";
import OrderSummary from "../components/orderSuccess/OrderSummary";
import OrderTrackingLink from "../components/orderSuccess/OrderTrackingLink";
import ThankYouMessage from "../components/orderSuccess/ThankYouMessage";
import { getOrderByIdApi } from "../services/orderApi";

const OrderSuccessPage = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrder = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getOrderByIdApi(id);
      const data = response?.data;

      if (data?.success) {
        setOrder(data.order);
      } else {
        setError("Failed to load order details");
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong while fetching order"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="animate-pulse space-y-4">
              <div className="h-8 w-72 rounded bg-gray-100" />
              <div className="h-4 w-96 rounded bg-gray-100" />
              <div className="h-56 w-full rounded bg-gray-100" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-red-200 bg-white p-10 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">
              Unable to load order
            </h2>
            <p className="mt-3 text-sm text-red-600">
              {error || "Order not found"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
            Order Confirmed
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Thank You For Your Order
          </h1>
          <p className="mt-3 text-base text-gray-600">
            Your order has been placed successfully. You can review the summary
            and track its status below.
          </p>

          <div className="mt-6">
            <Breadcrumbs
              items={[
                { label: "My Orders", to: "/orders" },
                { label: "Order Success" },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            <ThankYouMessage order={order} />
            <OrderTrackingLink order={order} />
            <CustomerServiceInfo />
          </div>

          <div className="space-y-6">
            <OrderSummary order={order} />
            <ContinueShoppingButton />
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderSuccessPage;