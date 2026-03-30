import React from "react";
import {
  Boxes,
  ShoppingCart,
  Users,
  Wallet,
  CheckCircle2,
  AlertTriangle,
  CreditCard,
} from "lucide-react";

const AdminStats = ({ stats }) => {
  const cards = [
    {
      title: "Total Sales",
      value: `₹${stats?.totalSales || 0}`,
      icon: <Wallet className="h-5 w-5" />,
    },
    {
      title: "Paid Sales",
      value: `₹${stats?.paidSales || 0}`,
      icon: <CheckCircle2 className="h-5 w-5" />,
    },
    {
      title: "Unpaid Sales",
      value: `₹${stats?.unpaidSales || 0}`,
      icon: <CreditCard className="h-5 w-5" />,
    },
    {
      title: "Total Orders",
      value: stats?.totalOrders || 0,
      icon: <ShoppingCart className="h-5 w-5" />,
    },
    {
      title: "Total Products",
      value: stats?.totalProducts || 0,
      icon: <Boxes className="h-5 w-5" />,
    },
    {
      title: "Total Users",
      value: stats?.totalUsers || 0,
      icon: <Users className="h-5 w-5" />,
    },
    {
      title: "Delivered Orders",
      value: stats?.deliveredOrders || 0,
      icon: <CheckCircle2 className="h-5 w-5" />,
    },
    {
      title: "Low Stock Alerts",
      value: stats?.lowStockProducts || 0,
      icon: <AlertTriangle className="h-5 w-5" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500">{card.title}</p>
              <h3 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                {card.value}
              </h3>
            </div>
            <div className="rounded-2xl bg-gray-100 p-3 text-gray-700">
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminStats;