import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

const ContinueShoppingButton = () => {
  return (
    <Link
      to="/products"
      className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-gray-900 px-5 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800"
    >
      <ShoppingBag className="h-4 w-4" />
      Continue Shopping
    </Link>
  );
};

export default ContinueShoppingButton;