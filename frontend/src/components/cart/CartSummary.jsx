import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, ShoppingBag } from "lucide-react";

const CartSummary = ({
  itemCount = 0,
  subtotal = 0,
  total = 0,
}) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-gray-900">Order Summary</h3>
        <p className="mt-1 text-sm text-gray-500">
          Review your cart before checkout.
        </p>
      </div>

      <div className="space-y-4 border-b border-gray-100 pb-5">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Total Items</span>
          <span className="font-semibold text-gray-900">{itemCount}</span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span className="font-semibold text-gray-900">₹{subtotal}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-5">
        <span className="text-base font-semibold text-gray-900">Total</span>
        <span className="text-2xl font-bold text-gray-900">₹{total}</span>
      </div>

      <Link
        to="/checkout"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800"
      >
        <ShoppingBag className="h-4 w-4" />
        Proceed to Checkout
      </Link>

      <div className="mt-4 flex items-start gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4">
        <ShieldCheck className="mt-0.5 h-5 w-5 text-gray-700" />
        <p className="text-xs leading-6 text-gray-500">
          Safe checkout, secured payment flow and order details protected for your account.
        </p>
      </div>
    </div>
  );
};

export default CartSummary;