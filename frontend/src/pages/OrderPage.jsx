import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Breadcrumbs from "../components/products/Breadcrumbs";
import AddressDetails from "../components/order/AddressDetails";
import OrderSummary from "../components/order/OrderSummary";
import ProductList from "../components/order/ProductList";
import { getOrderByIdApi } from "../services/orderApi";

const OrderPage = () => {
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
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="space-y-4 animate-pulse">
              <div className="h-8 w-56 rounded bg-gray-100" />
              <div className="h-5 w-72 rounded bg-gray-100" />
              <div className="h-40 w-full rounded bg-gray-100" />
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
            <h2 className="text-2xl font-bold text-gray-900">Order not found</h2>
            <p className="mt-3 text-sm text-red-600">
              {error || "Unable to load order details."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const totalItems =
    order.orderItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
            Order Details
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Order #{order._id}
          </h1>
          <p className="mt-3 text-base text-gray-600">
            View your complete order information, addresses and purchased items.
          </p>

          <div className="mt-6">
            <Breadcrumbs
              items={[
                { label: "My Orders", to: "/orders" },
                { label: "Order Details" },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
          <StatCard title="Order Status" value={order.orderStatus} capitalize />
          <StatCard title="Payment Status" value={order.isPaid ? "Paid" : "Unpaid"} />
          <StatCard title="Items" value={String(totalItems)} />
          <StatCard title="Total Amount" value={`₹${order.totalPrice}`} />
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            <AddressDetails
              billingAddress={order.billingAddress}
              shippingAddress={order.shippingAddress}
            />

            <ProductList products={order.orderItems || []} />
          </div>

          <div className="space-y-6">
            <OrderSummary order={order} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderPage;

const StatCard = ({ title, value, capitalize = false }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <h3
        className={`mt-3 text-2xl font-bold tracking-tight text-gray-900 ${
          capitalize ? "capitalize" : ""
        }`}
      >
        {value}
      </h3>
    </div>
  );
};