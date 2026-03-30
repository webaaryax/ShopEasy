import OrderList from "../components/adminOrders/OrderList.jsx";
import Pagination from "../components/adminOrders/Pagination.jsx";
import React, { useEffect, useMemo, useState } from "react";
import { Package, CheckCircle2, Truck, Wallet } from "lucide-react";
import { getOrdersApi } from "../services/orderApi";

const LIMIT = 10;

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getOrdersApi({
        page,
        limit: LIMIT,
      });

      const data = response?.data;

      if (data?.success) {
        setOrders(data.orders || []);
        setPage(data.page || 1);
        setPages(data.pages || 1);
        setTotalOrders(data.totalOrders || 0);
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

  useEffect(() => {
    fetchOrders();
  }, [page]);

  const stats = useMemo(() => {
    return {
      delivered: orders.filter((item) => item.orderStatus === "delivered").length,
      pending: orders.filter((item) =>
        ["pending", "confirmed", "processing"].includes(item.orderStatus)
      ).length,
      paid: orders.filter((item) => item.isPaid).length,
    };
  }, [orders]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Admin Orders
            </h1>
            <p className="text-sm text-gray-500">
              Saare orders ko manage karo aur details ko track karo.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Orders"
            value={totalOrders}
            icon={<Package className="h-5 w-5" />}
          />
          <StatCard
            title="Delivered Orders"
            value={stats.delivered}
            icon={<CheckCircle2 className="h-5 w-5" />}
          />
          <StatCard
            title="Pending Orders"
            value={stats.pending}
            icon={<Truck className="h-5 w-5" />}
          />
          <StatCard
            title="Paid Orders"
            value={stats.paid}
            icon={<Wallet className="h-5 w-5" />}
          />
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        ) : null}

        <OrderList orders={orders} loading={loading} />

        <Pagination
          page={page}
          pages={pages || 1}
          totalItems={totalOrders}
          limit={LIMIT}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
};

export default AdminOrdersPage;

const StatCard = ({ title, value, icon }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
            {value}
          </h3>
        </div>
        <div className="rounded-2xl bg-gray-100 p-3 text-gray-700">{icon}</div>
      </div>
    </div>
  );
};