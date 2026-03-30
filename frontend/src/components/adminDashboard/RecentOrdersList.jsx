import React from "react";
import { Link } from "react-router-dom";
import { Eye } from "lucide-react";

const getStatusClasses = (status) => {
  switch (status) {
    case "delivered":
      return "bg-green-100 text-green-700";
    case "cancelled":
      return "bg-red-100 text-red-700";
    case "shipped":
      return "bg-blue-100 text-blue-700";
    case "processing":
      return "bg-amber-100 text-amber-700";
    case "confirmed":
      return "bg-purple-100 text-purple-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const RecentOrdersList = ({ orders = [], loading = false }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Recent Orders</h3>
          <p className="mt-1 text-sm text-gray-500">
            Latest customer orders overview.
          </p>
        </div>

        <Link
          to="/admin/orders"
          className="text-sm font-semibold text-gray-700 hover:text-gray-900"
        >
          View All
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="h-16 animate-pulse rounded-2xl bg-gray-100" />
          ))}
        </div>
      ) : !orders.length ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center">
          <p className="text-sm font-medium text-gray-600">No recent orders</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order._id}
              className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-gray-900">
                  #{order._id}
                </p>
                <p className="mt-1 truncate text-xs text-gray-500">
                  {order.user?.name || "Customer"} • {order.user?.email || "—"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClasses(
                    order.orderStatus
                  )}`}
                >
                  {order.orderStatus}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    order.isPaid
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {order.isPaid ? "Paid" : "Unpaid"}
                </span>

                <span className="text-sm font-bold text-gray-900">
                  ₹{order.totalPrice}
                </span>

                <Link
                  to={`/admin/orders/${order._id}`}
                  className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  <Eye className="h-4 w-4" />
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentOrdersList;