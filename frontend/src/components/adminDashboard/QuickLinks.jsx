import React from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  ShoppingBag,
  TicketPercent,
  Package,
  Users,
} from "lucide-react";

const links = [
  {
    title: "Add Product",
    description: "Create a new product",
    to: "/admin/product/add",
    icon: <Plus className="h-5 w-5" />,
  },
  {
    title: "Manage Products",
    description: "Edit product inventory",
    to: "/admin/products",
    icon: <Package className="h-5 w-5" />,
  },
  {
    title: "Orders",
    description: "Track and manage orders",
    to: "/admin/orders",
    icon: <ShoppingBag className="h-5 w-5" />,
  },
  {
    title: "Coupons",
    description: "Create and update coupons",
    to: "/admin/coupon/add",
    icon: <TicketPercent className="h-5 w-5" />,
  },
  {
    title: "Users",
    description: "Manage customers",
    to: "/admin/users",
    icon: <Users className="h-5 w-5" />,
  },
];

const QuickLinks = () => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-gray-900">Quick Links</h3>
        <p className="mt-1 text-sm text-gray-500">
          Frequently used admin actions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {links.map((item) => (
          <Link
            key={item.title}
            to={item.to}
            className="rounded-2xl border border-gray-200 bg-gray-50 p-4 transition hover:bg-gray-100"
          >
            <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-white p-3 text-gray-700 shadow-sm">
                {item.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                <p className="mt-1 text-xs text-gray-500">{item.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickLinks;