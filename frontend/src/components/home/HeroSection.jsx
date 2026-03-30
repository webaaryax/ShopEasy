import React from "react";
import { ArrowRight, ShieldCheck, ShoppingBag, Truck, BadgePercent } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const highlights = [
    {
      icon: <Truck className="h-5 w-5" />,
      title: "Fast Delivery",
      text: "Quick and reliable shipping across India",
    },
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: "Secure Payments",
      text: "Trusted checkout with safe payment methods",
    },
    {
      icon: <BadgePercent className="h-5 w-5" />,
      title: "Best Offers",
      text: "Exclusive deals, discounts and festive sales",
    },
  ];

  const stats = [
    { value: "10K+", label: "Happy Customers" },
    { value: "5K+", label: "Products Available" },
    { value: "24/7", label: "Customer Support" },
  ];

  return (
    <section className="relative overflow-hidden border-b border-gray-200 bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.04),transparent_35%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.03),transparent_30%)]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gray-700">
            <ShoppingBag className="h-4 w-4" />
            Modern eCommerce Store
          </div>

          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Discover Products That Match Your Style and Needs
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            Shop premium quality products with smooth browsing, secure checkout,
            trusted delivery, and exclusive offers — all in one modern shopping experience.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gray-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Shop Now
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 py-4 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Learn More
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-gray-200 bg-gray-50 p-5"
              >
                <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center">
          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-[28px] border border-gray-200 bg-gray-900 p-6 text-white shadow-sm sm:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-300">
                New Season Collection
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight">
                Fresh Arrivals, Better Deals, Smarter Shopping
              </h2>
              <p className="mt-3 text-sm leading-7 text-gray-300">
                Explore trending categories, featured picks, and limited-time offers
                designed to make your shopping experience more valuable.
              </p>
              <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
              >
                Explore Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-[28px] border border-gray-200 bg-gray-50 p-6 shadow-sm"
              >
                <div className="inline-flex rounded-2xl bg-white p-3 text-gray-700 shadow-sm">
                  {item.icon}
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;