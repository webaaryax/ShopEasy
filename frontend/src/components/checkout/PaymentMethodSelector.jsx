import React from "react";
import { Banknote, CreditCard } from "lucide-react";

const methods = [
  {
    id: "cod",
    title: "Cash on Delivery",
    description: "Pay when your order arrives",
    icon: Banknote,
  },
  {
    id: "razorpay",
    title: "Razorpay / Online Payment",
    description: "Pay securely using card, UPI, wallet or net banking",
    icon: CreditCard,
  },
];

const PaymentMethodSelector = ({ value, onChange }) => {
  return (
    <div className="grid grid-cols-1 gap-4">
      {methods.map((method) => {
        const Icon = method.icon;
        const active = value === method.id;

        return (
          <label
            key={method.id}
            className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition ${
              active
                ? "border-gray-900 bg-gray-50 ring-2 ring-gray-200"
                : "border-gray-200 bg-white hover:bg-gray-50"
            }`}
          >
            <input
              type="radio"
              name="paymentMethod"
              checked={active}
              onChange={() => onChange(method.id)}
              className="mt-1 h-4 w-4 border-gray-300 text-gray-900 focus:ring-gray-400"
            />

            <div className="rounded-2xl bg-gray-100 p-3">
              <Icon className="h-5 w-5 text-gray-700" />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold text-gray-900">{method.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{method.description}</p>
            </div>
          </label>
        );
      })}
    </div>
  );
};

export default PaymentMethodSelector;