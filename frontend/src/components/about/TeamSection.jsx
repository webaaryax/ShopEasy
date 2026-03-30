import React from "react";
import { Headphones, PackageCheck, Shield, ShoppingCart } from "lucide-react";

const TeamSection = () => {
  const teamMembers = [
    {
      icon: <ShoppingCart className="h-5 w-5" />,
      name: "Store Operations Team",
      role: "eCommerce Management",
      description:
        "Handles product listings, catalog updates, pricing, and smooth day-to-day store operations.",
    },
    {
      icon: <PackageCheck className="h-5 w-5" />,
      name: "Fulfillment Team",
      role: "Order Processing & Dispatch",
      description:
        "Ensures orders are processed correctly, packed carefully, and dispatched on time.",
    },
    {
      icon: <Headphones className="h-5 w-5" />,
      name: "Customer Support Team",
      role: "Customer Experience",
      description:
        "Helps customers with product questions, order support, and after-sales assistance.",
    },
    {
      icon: <Shield className="h-5 w-5" />,
      name: "Quality & Trust Team",
      role: "Quality Control",
      description:
        "Maintains shopping quality standards, policy transparency, and secure customer experience.",
    },
  ];

  return (
    <div>
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Our Team
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
          The People Behind Our eCommerce Experience
        </h2>
        <p className="mt-4 text-base leading-8 text-gray-600">
          Our team works together to make sure every part of your shopping
          journey feels smooth, secure, and satisfying — from browsing products
          to receiving your order.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {teamMembers.map((member) => (
          <div
            key={member.name}
            className="rounded-3xl border border-gray-200 bg-gray-50 p-6 transition hover:bg-white hover:shadow-sm"
          >
            <div className="mb-4 inline-flex rounded-2xl bg-white p-3 text-gray-700 shadow-sm">
              {member.icon}
            </div>

            <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
            <p className="mt-1 text-sm font-semibold text-gray-500">
              {member.role}
            </p>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              {member.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamSection;