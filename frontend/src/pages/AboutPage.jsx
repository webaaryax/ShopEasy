import React from "react";
import Awards from "../components/about/Awards.jsx";
import CompanyInfo from "../components/about/CompanyInfo.jsx";
import TeamSection from "../components/about/TeamSection.jsx";
import { ShoppingBag, Truck, ShieldCheck } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-1.5 text-xs font-semibold text-gray-700">
              <ShoppingBag className="h-4 w-4" />
              About Our Store
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Your Trusted eCommerce Destination
            </h1>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              We are a modern eCommerce company committed to bringing customers
              high-quality products, reliable service, and a smooth online
              shopping experience. Our mission is to make shopping simple,
              affordable, and trustworthy for everyone.
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-gray-100/40 to-transparent" />
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-2xl bg-gray-100 p-3 text-gray-700">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              Wide Product Range
            </h3>
            <p className="mt-2 text-sm leading-7 text-gray-600">
              From everyday essentials to premium collections, we provide a
              variety of products to match customer needs.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-2xl bg-gray-100 p-3 text-gray-700">
              <Truck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              Fast & Reliable Delivery
            </h3>
            <p className="mt-2 text-sm leading-7 text-gray-600">
              We ensure orders are processed quickly and delivered safely so
              customers can shop with confidence.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-2xl bg-gray-100 p-3 text-gray-700">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              Secure Shopping Experience
            </h3>
            <p className="mt-2 text-sm leading-7 text-gray-600">
              Customer trust matters to us, which is why we focus on secure
              payments, transparent policies, and quality support.
            </p>
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <CompanyInfo />
        </div>
      </section>

      {/* Awards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <Awards />
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-4 py-4 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <TeamSection />
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Shop with Confidence
          </h2>
          <p className="mt-3 text-gray-600">
            Discover quality products, smooth checkout, and reliable service —
            all in one place.
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <a
              href="/products"
              className="rounded-2xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Explore Products
            </a>

            <a
              href="/contact"
              className="rounded-2xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;