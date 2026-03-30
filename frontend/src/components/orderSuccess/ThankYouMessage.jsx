import React from "react";
import { CheckCircle2, CalendarDays, PackageCheck } from "lucide-react";

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const ThankYouMessage = ({ order }) => {
  return (
    <div className="rounded-3xl border border-green-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold text-gray-900">
            Order Placed Successfully
          </h2>
          <p className="mt-2 text-sm leading-7 text-gray-600">
            Thank you for shopping with us. Your order has been confirmed and is
            now being prepared for the next step in the fulfillment process.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <InfoChip
              icon={<PackageCheck className="h-4 w-4" />}
              label="Order ID"
              value={order?._id || "—"}
            />
            <InfoChip
              icon={<CalendarDays className="h-4 w-4" />}
              label="Order Date"
              value={formatDate(order?.createdAt)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYouMessage;

const InfoChip = ({ icon, label, value }) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-3">
      <div className="rounded-xl bg-white p-2 text-gray-700">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-500">{label}</p>
        <p className="truncate text-sm font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  );
};