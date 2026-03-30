import React from "react";
import ViewOrderButton from "./ViewOrderButton";
import { Package, CreditCard, Truck, CalendarDays } from "lucide-react";

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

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

const getPaymentClasses = (isPaid) => {
  return isPaid
    ? "bg-green-100 text-green-700"
    : "bg-red-100 text-red-700";
};

const OrderHistoryList = ({ orders = [], loading = false }) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="animate-pulse space-y-3">
              <div className="h-5 w-48 rounded bg-gray-100" />
              <div className="h-4 w-full rounded bg-gray-100" />
              <div className="h-4 w-3/4 rounded bg-gray-100" />
              <div className="h-10 w-32 rounded bg-gray-100" />
            </div>
          </div>
        ))}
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
          Abhi tak koi matching order nahi mila.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {orders.map((order) => {
        const totalItems =
          order.orderItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;

        const firstItems = order.orderItems?.slice(0, 2) || [];

        return (
          <div
            key={order._id}
            className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="truncate text-lg font-bold text-gray-900">
                    Order #{order._id}
                  </h3>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClasses(
                      order.orderStatus
                    )}`}
                  >
                    {order.orderStatus}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getPaymentClasses(
                      order.isPaid
                    )}`}
                  >
                    {order.isPaid ? "Paid" : "Unpaid"}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <InfoChip
                    icon={<CalendarDays className="h-4 w-4" />}
                    label="Date"
                    value={formatDate(order.createdAt)}
                  />
                  <InfoChip
                    icon={<Package className="h-4 w-4" />}
                    label="Items"
                    value={`${totalItems} item(s)`}
                  />
                  <InfoChip
                    icon={<Truck className="h-4 w-4" />}
                    label="Delivery"
                    value={order.deliveryMethod || "standard"}
                  />
                  <InfoChip
                    icon={<CreditCard className="h-4 w-4" />}
                    label="Payment"
                    value={order.paymentMethod || "cod"}
                  />
                </div>

                <div className="mt-5 space-y-3">
                  {firstItems.map((item, index) => (
                    <div
                      key={`${item.product?._id || item.name}-${index}`}
                      className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-3"
                    >
                      <div className="h-14 w-14 overflow-hidden rounded-2xl border border-gray-200 bg-white">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-gray-900">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Qty: {item.quantity} × ₹{item.price}
                        </p>
                      </div>
                    </div>
                  ))}

                  {order.orderItems?.length > 2 ? (
                    <p className="text-xs font-medium text-gray-500">
                      + {order.orderItems.length - 2} more item(s)
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex w-full flex-col gap-4 lg:w-auto lg:min-w-55">
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Total Amount
                  </p>
                  <p className="mt-2 text-2xl font-bold text-gray-900">
                    ₹{order.totalPrice}
                  </p>
                </div>

                <ViewOrderButton orderId={order._id} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OrderHistoryList;

const InfoChip = ({ icon, label, value }) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-3">
      <div className="rounded-xl bg-white p-2 text-gray-600">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-500">{label}</p>
        <p className="truncate text-sm font-semibold capitalize text-gray-900">
          {value}
        </p>
      </div>
    </div>
  );
};