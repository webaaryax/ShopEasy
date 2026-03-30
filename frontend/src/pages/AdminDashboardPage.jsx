import React, { useEffect, useState } from "react";

import AdminStats from "../components/adminDashboard/AdminStats.jsx";
import LowStockAlerts from "../components/adminDashboard/LowStockAlerts.jsx";
import QuickLinks from "../components/adminDashboard/QuickLinks.jsx";
import RecentOrdersList from "../components/adminDashboard/RecentOrdersList.jsx";
import SalesChart from "../components/adminDashboard/SalesChart.jsx";
import {
  getDashboardOverviewApi,
  getLowStockProductsApi,
  getRecentOrdersApi,
  getSalesChartApi,
} from "../services/dashboardApi";

const AdminDashboardPage = () => {
  const [stats, setStats] = useState({});
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [chartData, setChartData] = useState([]);

  const [loading, setLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [overviewRes, stockRes, recentRes] = await Promise.all([
        getDashboardOverviewApi(),
        getLowStockProductsApi({ limit: 6 }),
        getRecentOrdersApi({ limit: 6 }),
      ]);

      if (overviewRes?.data?.success) {
        setStats(overviewRes.data.stats || {});
      }

      if (stockRes?.data?.success) {
        setLowStockProducts(stockRes.data.products || []);
      }

      if (recentRes?.data?.success) {
        setRecentOrders(recentRes.data.orders || []);
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong while fetching dashboard data"
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchChartData = async () => {
    try {
      setChartLoading(true);

      const response = await getSalesChartApi({ days: 7 });

      if (response?.data?.success) {
        setChartData(response.data.chartData || []);
      }
    } catch (err) {
      console.error("Chart fetch error:", err);
    } finally {
      setChartLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    fetchChartData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Store performance, sales, low stock products aur recent orders ka overview.
          </p>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        ) : null}

        <AdminStats stats={stats} />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <SalesChart chartData={chartData} loading={chartLoading} />
          <QuickLinks />
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <LowStockAlerts products={lowStockProducts} loading={loading} />
          <RecentOrdersList orders={recentOrders} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
