import React from "react";
import { Link } from "react-router-dom";
import { Eye } from "lucide-react";

const ViewOrderButton = ({ orderId }) => {
  return (
    <Link
      to={`/order/${orderId}`}
      className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
    >
      <Eye className="h-4 w-4" />
      View Order
    </Link>
  );
};

export default ViewOrderButton;