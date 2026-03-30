// src/components/admin/AdminSidebar.jsx

import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingBag,
  TicketPercent,
  LogOut,
  ShieldCheck,
  Mail,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const menuItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin/dashboard",
      matchPaths: [ "/admin/dashboard"],
    },

    {
      label: "Product",
      icon: Package,
      path: "/admin/products",
      matchPaths: ["/admin/products", "/admin/product"],
    },
    {
      label: "User",
      icon: Users,
      path: "/admin/users",
      matchPaths: ["/admin/users", "/admin/user"],
    },
    {
      label: "Order",
      icon: ShoppingBag,
      path: "/admin/orders",
      matchPaths: ["/admin/orders", "/admin/order"],
    },
    {
      label: "Coupon",
      icon: TicketPercent,
      path: "/admin/coupons",
      matchPaths: ["/admin/coupons", "/admin/coupon"],
    },
    {
      label: "Contact Messages",
      icon: Mail,
      path: "/admin/contact-messages",
      matchPaths: ["/admin/contact-messages"],
    },
    {
  label: "Newsletter",
  icon: Mail,
  path: "/admin/newsletter",
  matchPaths: ["/admin/newsletter"],
},
  ];

  const isActiveMenu = (matchPaths) => {
    return matchPaths.some((item) => location.pathname.startsWith(item));
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="flex min-h-screen w-70 flex-col border-r border-slate-200 bg-white shadow-sm">
      {/* Top Brand */}
      <div className="border-b border-slate-200 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Admin Panel
            </h2>
            <p className="text-sm text-slate-500">Store Management</p>
          </div>
        </div>
      </div>

      {/* Admin Info */}
      <div className="border-b border-slate-200 px-6 py-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Logged in as
        </p>
        <h3 className="mt-2 text-base font-semibold text-slate-900">
          {user?.name || "Admin User"}
        </h3>
        <p className="truncate text-sm text-slate-500">
          {user?.email || "admin@example.com"}
        </p>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-6">
        <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Main Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActiveMenu(item.matchPaths);

            return (
              <NavLink
                key={item.label}
                to={item.path}
                className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-700 hover:bg-slate-100 hover:text-blue-600"
                }`}
              >
                <Icon
                  size={20}
                  className={`transition ${
                    active ? "text-white" : "text-slate-500 group-hover:text-blue-600"
                  }`}
                />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Logout */}
      <div className="border-t border-slate-200 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;