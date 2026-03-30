import React from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../../context/CartContext";

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const increaseQty = () => {
    if (item.qty < item.stock) {
      updateQuantity(item._id, item.qty + 1);
    }
  };

  const decreaseQty = () => {
    if (item.qty > 1) {
      updateQuantity(item._id, item.qty - 1);
    }
  };

  const lineTotal = item.price * item.qty;

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row">
        <div className="h-28 w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 sm:w-28">
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-gray-400">
              No Image
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <Link to={`/products/${item.slug}`}>
                <h3 className="truncate text-lg font-semibold text-gray-900 transition hover:text-gray-700">
                  {item.name}
                </h3>
              </Link>

              <p className="mt-1 text-sm text-gray-500">
                Unit Price: <span className="font-semibold text-gray-800">₹{item.price}</span>
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {item.stock > 0 ? `${item.stock} available` : "Out of stock"}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-xl font-bold text-gray-900">₹{lineTotal}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex w-fit items-center rounded-2xl border border-gray-200 bg-gray-50 p-1">
              <button
                type="button"
                onClick={decreaseQty}
                disabled={item.qty <= 1}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-gray-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Minus className="h-4 w-4" />
              </button>

              <span className="min-w-[48px] text-center text-sm font-semibold text-gray-900">
                {item.qty}
              </span>

              <button
                type="button"
                onClick={increaseQty}
                disabled={item.qty >= item.stock}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-gray-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => removeFromCart(item._id)}
              className="inline-flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;