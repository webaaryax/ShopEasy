import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Truck } from "lucide-react";

const OrderTrackingLink = ({ order }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-gray-100 p-3">
            <Truck className="h-5 w-5 text-gray-700" />
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Track Your Order
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              View detailed order status, products, payment details and delivery
              information.
            </p>
          </div>
        </div>

        <Link
          to={`/orders/${order?._id}`}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          Track Order
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};

export default OrderTrackingLink;