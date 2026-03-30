import React from "react";
import { Link } from "react-router-dom";
import {
  RotateCcw,
  ShieldCheck,
  PackageSearch,
  ClipboardList,
  MessageCircleMore,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";
import ReturnPolicyDetails from "../components/ReturnPolicy/ReturnPolicyDetails.jsx";

const returnHighlights = [
  {
    id: 1,
    title: "Easy Returns",
    description:
      "Eligible products can be returned within the allowed return window as per our policy terms.",
    icon: RotateCcw,
  },
  {
    id: 2,
    title: "Quality Assurance",
    description:
      "We review each return request carefully to ensure a fair and smooth resolution process.",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Simple Process",
    description:
      "Customers can raise return requests easily by sharing order details and issue information.",
    icon: ClipboardList,
  },
  {
    id: 4,
    title: "Support Assistance",
    description:
      "Our support team is available to help you with returns, replacements, and related questions.",
    icon: MessageCircleMore,
  },
];

const overviewItems = [
  "Return Eligibility",
  "Return Window",
  "Non-Returnable Items",
  "Damaged or Incorrect Orders",
  "Return Request Process",
];

const ReturnPolicyPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-r from-slate-900 via-emerald-900 to-slate-900 text-white">
        <div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-emerald-100 backdrop-blur">
              Returns, Eligibility & Support
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Return Policy
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-200 sm:text-lg">
              Learn about our return process, eligible conditions, return
              timelines, and important guidelines for returning products.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="relative z-10 -mt-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {returnHighlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <Icon size={22} />
                </div>

                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-24 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <PackageSearch size={22} />
              </div>

              <h2 className="mt-4 text-xl font-bold text-gray-900">
                Policy Overview
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Please read this return policy carefully to understand product
                return eligibility, conditions, timelines, and support process.
              </p>

              <div className="mt-6 space-y-3">
                {overviewItems.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3"
                  >
                    <p className="text-sm font-semibold text-gray-800">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Details */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8 md:p-10">
              <div className="mb-8 border-b border-gray-100 pb-6">
                <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  Detailed Return Policy
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600 sm:text-base">
                  This page explains our return terms, eligible scenarios,
                  return timelines, exclusions, and the steps you can follow to
                  request a return or get support.
                </p>
              </div>

              <ReturnPolicyDetails />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Support Section */}
      <section className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <BadgeCheck size={24} />
          </div>

          <h3 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
            Need help with a return request?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            If you received a damaged, incorrect, or unsatisfactory product,
            contact our support team and we will help you with the next steps.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Request Return Support
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/refund-policy"
              className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              View Refund Policy
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReturnPolicyPage;