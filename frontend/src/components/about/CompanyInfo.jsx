import React from "react";
import { Building2, Globe, ShieldCheck, Truck } from "lucide-react";

const CompanyInfo = () => {
  const highlights = [
    {
      icon: <Building2 className="h-5 w-5" />,
      title: "Who We Are",
      text: "We are a customer-focused eCommerce company dedicated to delivering quality products, trusted service, and a seamless shopping experience.",
    },
    {
      icon: <Globe className="h-5 w-5" />,
      title: "Our Mission",
      text: "Our mission is to make online shopping simple, affordable, and accessible by offering a wide range of products with a smooth digital experience.",
    },
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: "Customer Trust",
      text: "We believe trust is the foundation of every successful store, so we focus on secure payments, transparent policies, and dependable customer support.",
    },
    {
      icon: <Truck className="h-5 w-5" />,
      title: "Reliable Fulfillment",
      text: "From order placement to doorstep delivery, we work to ensure every customer receives their products safely and on time.",
    },
  ];

  const stats = [
    { label: "Happy Customers", value: "10K+" },
    { label: "Products Listed", value: "5K+" },
    { label: "Orders Delivered", value: "25K+" },
    { label: "Support Availability", value: "24/7" },
  ];

  return (
    <div>
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Company Information
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
          Built Around Quality, Convenience, and Trust
        </h2>
        <p className="mt-4 text-base leading-8 text-gray-600">
          Our eCommerce platform is designed to connect customers with quality
          products through a fast, secure, and user-friendly shopping
          experience. We focus on value, reliability, and long-term customer
          satisfaction.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-gray-200 bg-gray-50 p-5"
          >
            <div className="mb-4 inline-flex rounded-2xl bg-white p-3 text-gray-700 shadow-sm">
              {item.icon}
            </div>
            <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-gray-600">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-gray-200 bg-white p-5 text-center shadow-sm"
          >
            <h4 className="text-3xl font-bold text-gray-900">{stat.value}</h4>
            <p className="mt-2 text-sm font-medium text-gray-500">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanyInfo;