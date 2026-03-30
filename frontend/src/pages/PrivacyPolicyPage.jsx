import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  Eye,
  FileText,
  Mail,
  BadgeCheck,
} from "lucide-react";
import PrivacyPolicyDetails from "../components/PrivacyPolicy/PrivacyPolicyDetails.jsx";

const privacyHighlights = [
  {
    id: 1,
    title: "Data Protection",
    description:
      "We take appropriate measures to protect your personal information and keep it secure.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    title: "Secure Handling",
    description:
      "Your information is processed carefully and only for valid business purposes.",
    icon: Lock,
  },
  {
    id: 3,
    title: "Transparency",
    description:
      "We clearly explain what data we collect, why we collect it, and how it is used.",
    icon: Eye,
  },
  {
    id: 4,
    title: "Policy Commitment",
    description:
      "Our privacy practices are designed to build trust and maintain a safe user experience.",
    icon: BadgeCheck,
  },
];

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-100">
      
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-r from-slate-900 via-indigo-900 to-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 md:py-20">
          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-indigo-100 backdrop-blur">
              Privacy & Data Protection
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Privacy Policy
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-200 sm:text-lg">
              Learn how we collect, use, store, and protect your personal
              information while providing a secure and trusted shopping experience.
            </p>

          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="relative z-10 -mt-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {privacyHighlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <Icon size={22} />
                </div>

                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-gray-600 leading-6">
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

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <FileText size={22} />
              </div>

              <h2 className="mt-4 text-xl font-bold text-gray-900">
                Policy Overview
              </h2>

              <p className="mt-3 text-sm text-gray-600 leading-6">
                Review how your data is collected, used, and protected on our platform.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  "Information Collection",
                  "Data Usage",
                  "Cookies & Tracking",
                  "Security Measures",
                  "User Rights",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3"
                  >
                    <p className="text-sm font-semibold text-gray-800">
                      {item}
                    </p>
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
                  Detailed Privacy Policy
                </h2>

                <p className="mt-3 text-sm text-gray-600 leading-6 sm:text-base">
                  This page explains what data we collect, how we use it,
                  how we protect it, and your rights regarding your personal information.
                </p>
              </div>

              <PrivacyPolicyDetails />

            </div>
          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Mail size={24} />
          </div>

          <h3 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
            Questions about your privacy?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-600 leading-6 sm:text-base">
            If you have any concerns regarding your data, feel free to contact our support team.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">

            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              Contact Support
            </Link>

            <Link
              to="/terms-and-conditions"
              className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Read Terms & Conditions
            </Link>

          </div>

        </div>
      </section>

    </div>
  );
};

export default PrivacyPolicyPage;