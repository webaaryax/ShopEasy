import React from "react";
import { Minus, Plus } from "lucide-react";

const QuantitySelector = ({ quantity, setQuantity, stock = 0 }) => {
  const decrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increase = () => {
    if (quantity < stock) setQuantity(quantity + 1);
  };

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        Quantity
      </label>

      <div className="inline-flex items-center rounded-2xl border border-gray-200 bg-gray-50 p-1">
        <button
          type="button"
          onClick={decrease}
          disabled={quantity <= 1}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-gray-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Minus className="h-4 w-4" />
        </button>

        <span className="min-w-14 text-center text-base font-semibold text-gray-900">
          {quantity}
        </span>

        <button
          type="button"
          onClick={increase}
          disabled={quantity >= stock}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-gray-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default QuantitySelector;