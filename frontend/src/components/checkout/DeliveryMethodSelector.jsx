import React from "react";
import { Clock3, Truck } from "lucide-react";

const methods = [
  {
    id: "standard",
    title: "Standard Delivery",
    description: "Delivery in 4-6 business days",
    price: 0,
    icon: Truck,
  },
  {
    id: "express",
    title: "Express Delivery",
    description: "Delivery in 1-2 business days",
    price: 99,
    icon: Clock3,
  },
];

const DeliveryMethodSelector = ({ value, onChange }) => {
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
              name="deliveryMethod"
              checked={active}
              onChange={() => onChange(method.id)}
              className="mt-1 h-4 w-4 border-gray-300 text-gray-900 focus:ring-gray-400"
            />

            <div className="rounded-2xl bg-gray-100 p-3">
              <Icon className="h-5 w-5 text-gray-700" />
            </div>

            <div className="flex-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-sm font-semibold text-gray-900">{method.title}</h3>
                <span className="text-sm font-bold text-gray-900">
                  {method.price === 0 ? "Free" : `₹${method.price}`}
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-500">{method.description}</p>
            </div>
          </label>
        );
      })}
    </div>
  );
};

export default DeliveryMethodSelector;