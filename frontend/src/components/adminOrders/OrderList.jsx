import React from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  CreditCard,
  Eye,
  Package,
  Truck,
  User,
} from "lucide-react";

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getOrderStatusClasses = (status) => {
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

const getPaymentStatusClasses = (isPaid) => {
  return isPaid
    ? "bg-green-100 text-green-700"
    : "bg-red-100 text-red-700";
};

const OrderList = ({ orders = [], loading = false }) => {
  if (loading) {
    return (
      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        <div className="animate-pulse p-6">
          <div className="mb-4 h-6 w-48 rounded bg-gray-100" />
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-20 rounded-2xl bg-gray-100" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!orders.length) {
    return (
      <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center shadow-sm">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
          <Package className="h-10 w-10 text-gray-500" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">No orders found</h3>
        <p className="mt-3 text-sm text-gray-500">
          फिलहाल कोई order available nahi hai.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Customer
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Date
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Payment
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Delivery
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Status
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Total
              </th>
              <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => {
              const totalItems =
                order.orderItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;

              return (
                <tr key={order._id} className="hover:bg-gray-50/70">
                  

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-2xl bg-gray-100 p-2">
                        <User className="h-4 w-4 text-gray-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-gray-900">
                          {order.user?.name || "Customer"}
                        </p>
                        <p className="truncate text-xs text-gray-500">
                          {order.user?.email || "—"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="inline-flex items-center gap-2 text-sm text-gray-700">
                      <CalendarDays className="h-4 w-4 text-gray-500" />
                      {formatDate(order.createdAt)}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 text-sm capitalize text-gray-700">
                        <CreditCard className="h-4 w-4 text-gray-500" />
                        {order.paymentMethod || "cod"}
                      </div>
                      <div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getPaymentStatusClasses(
                            order.isPaid
                          )}`}
                        >
                          {order.isPaid ? "Paid" : "Unpaid"}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="inline-flex items-center gap-2 text-sm capitalize text-gray-700">
                      <Truck className="h-4 w-4 text-gray-500" />
                      {order.deliveryMethod || "standard"}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getOrderStatusClasses(
                        order.orderStatus
                      )}`}
                    >
                      {order.orderStatus}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-gray-900">
                      ₹{order.totalPrice}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <Link
                        to={`/admin/order/${order._id}`}
                        className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                      >
                        <Eye className="h-4 w-4" />
                        View
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderList;