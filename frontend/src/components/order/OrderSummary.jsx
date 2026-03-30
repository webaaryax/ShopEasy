import React from "react";
import { CalendarDays, CreditCard, PackageCheck, Truck } from "lucide-react";

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const OrderSummary = ({ order }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-gray-900">Order Summary</h3>
        <p className="mt-1 text-sm text-gray-500">
          Complete payment and delivery information.
        </p>
      </div>

      <div className="space-y-3">
        <InfoRow
          icon={<CalendarDays className="h-4 w-4" />}
          label="Order Date"
          value={formatDate(order.createdAt)}
        />
        <InfoRow
          icon={<PackageCheck className="h-4 w-4" />}
          label="Order Status"
          value={order.orderStatus}
          capitalize
        />
        <InfoRow
          icon={<CreditCard className="h-4 w-4" />}
          label="Payment Method"
          value={order.paymentMethod}
          capitalize
        />
        <InfoRow
          icon={<CreditCard className="h-4 w-4" />}
          label="Payment Status"
          value={order.isPaid ? "Paid" : "Unpaid"}
        />
        <InfoRow
          icon={<Truck className="h-4 w-4" />}
          label="Delivery Method"
          value={order.deliveryMethod}
          capitalize
        />
      </div>

      <div className="my-6 border-t border-gray-100" />

      <div className="space-y-4">
        <PriceRow label="Items Price" value={`₹${order.itemsPrice || 0}`} />
        <PriceRow
          label="Shipping Price"
          value={
            Number(order.shippingPrice || 0) === 0
              ? "Free"
              : `₹${order.shippingPrice}`
          }
        />
        <PriceRow
          label="Discount"
          value={
            Number(order.discountPrice || 0) > 0
              ? `- ₹${order.discountPrice}`
              : "₹0"
          }
          valueClassName="text-red-600"
        />

        {order.couponCode ? (
          <PriceRow
            label="Coupon Code"
            value={order.couponCode}
            valueClassName="uppercase"
          />
        ) : null}
      </div>

      <div className="mt-6 border-t border-gray-100 pt-5">
        <div className="flex items-center justify-between">
          <span className="text-base font-semibold text-gray-900">Total</span>
          <span className="text-2xl font-bold text-gray-900">
            ₹{order.totalPrice || 0}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;

const InfoRow = ({ icon, label, value, capitalize = false }) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-3">
      <div className="rounded-xl bg-white p-2 text-gray-600">{icon}</div>
      <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
        <span className="text-sm font-medium text-gray-500">{label}</span>
        <span
          className={`text-sm font-semibold text-gray-900 ${
            capitalize ? "capitalize" : ""
          }`}
        >
          {value}
        </span>
      </div>
    </div>
  );
};

const PriceRow = ({ label, value, valueClassName = "" }) => {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="font-medium text-gray-500">{label}</span>
      <span className={`font-semibold text-gray-900 ${valueClassName}`}>
        {value}
      </span>
    </div>
  );
};