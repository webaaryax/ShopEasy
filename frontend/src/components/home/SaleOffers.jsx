import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgePercent, Gift, Sparkles, Truck } from "lucide-react";

const offers = [
  {
    title: "Mega Electronics Sale",
    subtitle: "Up to 40% Off",
    description:
      "Shop top gadgets, accessories, and smart devices with limited-time discounts.",
    icon: <BadgePercent className="h-6 w-6" />,
    link: "/products?category=Electronics&page=1",
    buttonText: "Shop Electronics",
    dark: true,
  },
  {
    title: "Fashion Week Deals",
    subtitle: "Flat 25% Off",
    description:
      "Refresh your wardrobe with trending fashion styles and exclusive seasonal offers.",
    icon: <Sparkles className="h-6 w-6" />,
    link: "/products?category=Fashion&page=1",
    buttonText: "Explore Fashion",
    dark: false,
  },
  {
    title: "Free Shipping Offer",
    subtitle: "On Selected Orders",
    description:
      "Enjoy free delivery on qualifying orders and make your shopping even better.",
    icon: <Truck className="h-6 w-6" />,
    link: "/products?page=1",
    buttonText: "Start Shopping",
    dark: false,
  },
];

const SaleOffers = () => {
  return (
    <section>
      <div className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Special Offers
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
          Deals You Shouldn’t Miss
        </h2>
        <p className="mt-3 text-base leading-8 text-gray-600">
          Discover special discounts, seasonal promotions, and limited-time
          offers curated to give you more value on every purchase.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        {/* Main big offer */}
        <div className="overflow-hidden rounded-4xl border border-gray-200 bg-gray-900 p-8 text-white shadow-sm sm:p-10">
          <div className="inline-flex rounded-2xl bg-white/10 p-3 text-white">
            <Gift className="h-6 w-6" />
          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">
            Limited Time Promotion
          </p>

          <h3 className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
            Big Seasonal Sale with Exclusive Savings
          </h3>

          <p className="mt-4 max-w-2xl text-base leading-8 text-gray-300">
            Shop premium products at special discounted prices. From fashion and
            electronics to home essentials, grab your favorites before the offer ends.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/products?page=1"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
            >
              Shop Offers
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/products?isFeatured=true&page=1"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Featured Deals
            </Link>
          </div>
        </div>

        {/* Side small offer cards */}
        <div className="grid grid-cols-1 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.title}
              className={`rounded-[28px] border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                offer.dark
                  ? "border-gray-200 bg-gray-900 text-white"
                  : "border-gray-200 bg-white text-gray-900"
              }`}
            >
              <div
                className={`inline-flex rounded-2xl p-3 ${
                  offer.dark
                    ? "bg-white/10 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {offer.icon}
              </div>

              <p
                className={`mt-5 text-sm font-semibold uppercase tracking-[0.18em] ${
                  offer.dark ? "text-gray-300" : "text-gray-500"
                }`}
              >
                {offer.subtitle}
              </p>

              <h3 className="mt-2 text-2xl font-bold tracking-tight">
                {offer.title}
              </h3>

              <p
                className={`mt-3 text-sm leading-7 ${
                  offer.dark ? "text-gray-300" : "text-gray-600"
                }`}
              >
                {offer.description}
              </p>

              <Link
                to={offer.link}
                className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold transition ${
                  offer.dark
                    ? "text-white hover:text-gray-200"
                    : "text-gray-700 hover:text-gray-900"
                }`}
              >
                {offer.buttonText}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SaleOffers;