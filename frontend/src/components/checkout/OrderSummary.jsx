import React from "react";
import { useCart } from "../../context/CartContext";

const OrderSummary = ({
  items = [],
  subtotal = 0,
  shipping = 0,
  total = 0,
  deliveryMethod = "standard",
  paymentMethod = "cod",
}) => {
  const { discountAmount } = useCart();

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-gray-900">Order Summary</h3>
        <p className="mt-1 text-sm text-gray-500">
          Review your order details before confirmation.
        </p>
      </div>

      {/* Product List */}
      <div className="space-y-4 border-b border-gray-100 pb-5">
        {items.map((item) => (
          <div key={item._id} className="flex items-start gap-3">
            <div className="h-14 w-14 overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-gray-900">
                {item.name}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Qty: {item.qty} × ₹{item.price}
              </p>
            </div>

            <div className="text-sm font-semibold text-gray-900">
              ₹{item.qty * item.price}
            </div>
          </div>
        ))}
      </div>

      {/* Pricing */}
      <div className="space-y-4 py-5">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span className="font-semibold text-gray-900">₹{subtotal}</span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Shipping</span>
          <span className="font-semibold text-gray-900">
            {shipping === 0 ? "Free" : `₹${shipping}`}
          </span>
        </div>

        {/* ✅ Discount from CartContext */}
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Discount</span>
          <span className="font-semibold text-red-600">
            {discountAmount > 0 ? `- ₹${discountAmount}` : "₹0"}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Delivery</span>
          <span className="font-semibold capitalize text-gray-900">
            {deliveryMethod}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Payment</span>
          <span className="font-semibold capitalize text-gray-900">
            {paymentMethod}
          </span>
        </div>
      </div>

      {/* Total */}
      <div className="flex items-center justify-between border-t border-gray-100 pt-5">
        <span className="text-base font-semibold text-gray-900">Total</span>
        <span className="text-2xl font-bold text-gray-900">₹{total}</span>
      </div>
    </div>
  );
};

export default OrderSummary;