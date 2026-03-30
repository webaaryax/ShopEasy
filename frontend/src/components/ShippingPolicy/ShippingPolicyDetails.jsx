import React from "react";
import {
  Clock3,
  Truck,
  BadgeDollarSign,
  MapPinned,
  AlertTriangle,
  ShieldCheck,
  PackageSearch,
  Headphones,
} from "lucide-react";

const policySections = [
  {
    id: 1,
    title: "Order Processing Time",
    icon: <Clock3 size={22} />,
    content:
      "All orders are usually processed within 1 to 3 business days after successful order confirmation. Orders placed on weekends or public holidays may be processed on the next working day. During high-demand periods, processing may take slightly longer.",
  },
  {
    id: 2,
    title: "Shipping Methods",
    icon: <Truck size={22} />,
    content:
      "We offer standard and, where available, express shipping options. The shipping methods shown during checkout depend on your location, product availability, and serviceability of the delivery area.",
  },
  {
    id: 3,
    title: "Shipping Charges",
    icon: <BadgeDollarSign size={22} />,
    content:
      "Shipping charges are calculated based on the order value, delivery location, product type, and selected shipping method. In some cases, free shipping may be available on eligible orders or promotional campaigns.",
  },
  {
    id: 4,
    title: "Delivery Coverage",
    icon: <MapPinned size={22} />,
    content:
      "We deliver to selected cities, towns, and serviceable pin codes through trusted courier partners. Delivery availability may vary depending on your region. If your location is not serviceable, the order may not be processed for shipping.",
  },
  {
    id: 5,
    title: "Estimated Delivery Time",
    icon: <PackageSearch size={22} />,
    content:
      "Estimated delivery time depends on your location and the shipping method selected at checkout. Standard delivery generally takes a few business days, while express delivery may arrive sooner. Delivery estimates are approximate and may vary due to logistics factors.",
  },
  {
    id: 6,
    title: "Shipping Delays",
    icon: <AlertTriangle size={22} />,
    content:
      "While we aim to deliver all orders within the estimated timeline, delays may occur due to weather conditions, public holidays, courier issues, remote area access, high order volume, or other unforeseen circumstances. We appreciate your patience in such cases.",
  },
  {
    id: 7,
    title: "Damaged, Lost, or Incorrect Orders",
    icon: <ShieldCheck size={22} />,
    content:
      "If you receive a damaged, defective, missing, or incorrect product, please contact our support team as soon as possible with your order details and product photos if applicable. We will review the case and assist you according to our return, refund, or replacement policy.",
  },
  {
    id: 8,
    title: "Tracking Your Shipment",
    icon: <Headphones size={22} />,
    content:
      "Once your order is shipped, tracking details may be shared through email, SMS, WhatsApp, or your account dashboard, depending on system setup. You can use the tracking information to monitor your shipment status until delivery.",
  },
];

const extraPoints = [
  "Orders are shipped only after payment confirmation for prepaid orders.",
  "Cash on Delivery may be available only in selected serviceable areas.",
  "Delivery timelines may differ for oversized, fragile, or special-category products.",
  "Customers must provide accurate shipping information to avoid delays or failed delivery attempts.",
  "We are not responsible for delays caused by incorrect address or unavailable recipient at the time of delivery.",
];

const ShippingPolicyDetails = () => {
  return (
    <div className="space-y-10">
      {/* Intro */}
      <div className="rounded-3xl border border-indigo-100 bg-linear-to-r from-indigo-50 via-white to-purple-50 p-6 md:p-8">
        <h3 className="text-xl font-bold text-gray-900 md:text-2xl">
          Shipping Information
        </h3>
        <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
          We are committed to delivering your orders safely and on time. Our
          shipping policy is designed to provide clear information about order
          processing, delivery timelines, shipping charges, and support in case
          of shipment-related issues.
        </p>
      </div>

      {/* Main Policy Sections */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {policySections.map((section) => (
          <div
            key={section.id}
            className="group rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100">
              {section.icon}
            </div>

            <h3 className="text-lg font-semibold text-gray-900 md:text-xl">
              {section.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
              {section.content}
            </p>
          </div>
        ))}
      </div>

      {/* Important Notes */}
      <div className="rounded-3xl border border-gray-200 bg-gray-50 p-6 md:p-8">
        <h3 className="text-xl font-bold text-gray-900 md:text-2xl">
          Important Notes
        </h3>

        <div className="mt-5 space-y-4">
          {extraPoints.map((point, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm"
            >
              <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-indigo-600" />
              <p className="text-sm leading-7 text-gray-700 md:text-base">
                {point}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Closing Section */}
      <div className="rounded-3xl bg-slate-900 p-6 text-white md:p-8">
        <h3 className="text-xl font-bold md:text-2xl">
          Customer Support for Shipping Queries
        </h3>
        <p className="mt-3 text-sm leading-7 text-slate-300 md:text-base">
          If you have any questions related to shipping, order dispatch,
          delivery timelines, or shipment tracking, please reach out to our
          support team. We are here to help make your shopping experience smooth
          and reliable.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
            Fast Support
          </span>
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
            Trusted Delivery
          </span>
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
            Safe Packaging
          </span>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicyDetails;