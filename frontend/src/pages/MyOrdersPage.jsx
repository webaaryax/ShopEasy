import React, { useEffect, useMemo, useState } from "react";
import { ShoppingBag } from "lucide-react";
import Breadcrumbs from "../components/products/Breadcrumbs";
import OrderFilter from "../components/myOrders/OrderFilter";
import OrderHistoryList from "../components/myOrders/OrderHistoryList";
import { getMyOrdersApi } from "../services/orderApi";

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getMyOrdersApi();

        if (response?.data?.success) {
          setOrders(response.data.orders || []);
        } else {
          setError("Failed to load orders");
        }
      } catch (err) {
        setError(
          err?.response?.data?.message ||
            err?.message ||
            "Something went wrong while fetching orders"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    let filtered = [...orders];

    if (search.trim()) {
      const keyword = search.trim().toLowerCase();

      filtered = filtered.filter((order) => {
        const matchesOrderId = order._id?.toLowerCase().includes(keyword);

        const matchesProduct = order.orderItems?.some((item) =>
          item.name?.toLowerCase().includes(keyword)
        );

        return matchesOrderId || matchesProduct;
      });
    }

    if (status) {
      filtered = filtered.filter((order) => order.orderStatus === status);
    }

    if (paymentStatus === "paid") {
      filtered = filtered.filter((order) => order.isPaid);
    }

    if (paymentStatus === "unpaid") {
      filtered = filtered.filter((order) => !order.isPaid);
    }

    return filtered;
  }, [orders, search, status, paymentStatus]);

  const handleResetFilters = () => {
    setSearch("");
    setStatus("");
    setPaymentStatus("");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
            Order History
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            My Orders
          </h1>
          <p className="mt-3 text-base text-gray-600">
            Apne saare orders ko track karo, filter karo aur details dekho.
          </p>

          <div className="mt-6">
            <Breadcrumbs items={[{ label: "My Orders" }]} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <StatCard
            title="Total Orders"
            value={orders.length}
          />
          <StatCard
            title="Delivered Orders"
            value={orders.filter((item) => item.orderStatus === "delivered").length}
          />
          <StatCard
            title="Pending Orders"
            value={
              orders.filter((item) =>
                ["pending", "confirmed", "processing", "shipped"].includes(
                  item.orderStatus
                )
              ).length
            }
          />
        </div>

        <div className="space-y-6">
          <OrderFilter
            search={search}
            setSearch={setSearch}
            status={status}
            setStatus={setStatus}
            paymentStatus={paymentStatus}
            setPaymentStatus={setPaymentStatus}
            onReset={handleResetFilters}
          />

          {error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          ) : null}

          {!loading && !orders.length ? (
            <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
                <ShoppingBag className="h-10 w-10 text-gray-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                No orders yet
              </h3>
              <p className="mt-3 text-sm text-gray-500">
                Jab tum order place karoge, wo yahan dikhai denge.
              </p>
            </div>
          ) : (
            <OrderHistoryList orders={filteredOrders} loading={loading} />
          )}
        </div>
      </section>
    </div>
  );
};

export default MyOrdersPage;

const StatCard = ({ title, value }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <h3 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
        {value}
      </h3>
    </div>
  );
};