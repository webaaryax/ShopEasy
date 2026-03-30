import React from "react";
import { Truck, PackageCheck, Clock, MapPin } from "lucide-react";
import ShippingPolicyDetails from "../components/ShippingPolicy/ShippingPolicyDetails.jsx";

const shippingHighlights = [
  {
    id: 1,
    title: "Fast Dispatch",
    description: "Orders are processed quickly and dispatched within the standard processing time.",
    icon: <Truck size={22} />,
  },
  {
    id: 2,
    title: "Safe Packaging",
    description: "Every order is packed carefully to ensure products arrive safely and securely.",
    icon: <PackageCheck size={22} />,
  },
  {
    id: 3,
    title: "Delivery Timeline",
    description: "Estimated delivery times depend on your location and selected shipping method.",
    icon: <Clock size={22} />,
  },
  {
    id: 4,
    title: "Wide Coverage",
    description: "We deliver to multiple regions with reliable shipping partners.",
    icon: <MapPin size={22} />,
  },
];

const ShippingPolicyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-slate-900 via-indigo-900 to-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-indigo-100 backdrop-blur">
              Shipping & Delivery Information
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              Shipping Policy
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-200 sm:text-lg">
              Learn more about our order processing, shipping methods, delivery
              timelines, and important shipping-related terms.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="relative -mt-8 z-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {shippingHighlights.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-24 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                Policy Overview
              </h2>
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Please review our shipping terms carefully to understand how
                orders are processed, shipped, and delivered.
              </p>

              <div className="mt-6 space-y-3">
                <div className="rounded-2xl bg-gray-50 px-4 py-3">
                  <p className="text-sm font-semibold text-gray-800">
                    Order Processing
                  </p>
                </div>
                <div className="rounded-2xl bg-gray-50 px-4 py-3">
                  <p className="text-sm font-semibold text-gray-800">
                    Shipping Charges
                  </p>
                </div>
                <div className="rounded-2xl bg-gray-50 px-4 py-3">
                  <p className="text-sm font-semibold text-gray-800">
                    Delivery Estimates
                  </p>
                </div>
                <div className="rounded-2xl bg-gray-50 px-4 py-3">
                  <p className="text-sm font-semibold text-gray-800">
                    Delays & Exceptions
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Policy Details */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8 md:p-10">
              <div className="mb-8 border-b border-gray-100 pb-6">
                <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  Detailed Shipping Policy
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600 sm:text-base">
                  This page outlines how shipping works on our platform,
                  including dispatch time, delivery estimates, shipping regions,
                  and customer support for shipment-related issues.
                </p>
              </div>

              <ShippingPolicyDetails />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Support Section */}
      <section className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-gray-900">
            Need help with your shipment?
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            If you have questions about delivery timelines, shipping charges, or
            order tracking, our support team is here to help you.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
              Contact Support
            </button>
            <button className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50">
              Track Your Order
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ShippingPolicyPage;