import React from "react";
import {
  RotateCcw,
  CalendarDays,
  XCircle,
  AlertTriangle,
  ClipboardCheck,
  PackageCheck,
  Headphones,
} from "lucide-react";

const returnSections = [
  {
    id: 1,
    title: "Return Eligibility",
    icon: <RotateCcw size={22} />,
    content:
      "Products are eligible for return only if they are unused, undamaged, and in their original packaging with all tags, accessories, and invoices intact. Items that show signs of use or damage caused by the customer may not be accepted.",
  },
  {
    id: 2,
    title: "Return Window",
    icon: <CalendarDays size={22} />,
    content:
      "Returns must be requested within the specified return period from the date of delivery. Requests made after the return window may not be accepted unless covered under special conditions.",
  },
  {
    id: 3,
    title: "Non-Returnable Items",
    icon: <XCircle size={22} />,
    content:
      "Certain items such as personal care products, customized items, digital goods, perishable items, or clearance sale products may not be eligible for return unless they are received damaged or defective.",
  },
  {
    id: 4,
    title: "Damaged or Incorrect Products",
    icon: <AlertTriangle size={22} />,
    content:
      "If you receive a damaged, defective, or incorrect product, please contact us within the allowed time frame with order details and product images. Our team will review the issue and provide a suitable resolution such as replacement or refund.",
  },
  {
    id: 5,
    title: "Return Request Process",
    icon: <ClipboardCheck size={22} />,
    content:
      "To initiate a return, you may submit a request through your account dashboard or contact support. Provide accurate details including order ID, product information, and reason for return to ensure faster processing.",
  },
  {
    id: 6,
    title: "Return Approval & Inspection",
    icon: <PackageCheck size={22} />,
    content:
      "Once your return request is approved, the product may be picked up or you may be asked to ship it back. After receiving the product, our team will inspect it to ensure it meets return conditions before proceeding further.",
  },
  {
    id: 7,
    title: "Customer Support Assistance",
    icon: <Headphones size={22} />,
    content:
      "If you need help at any stage of the return process, our support team is available to guide you. We aim to make the return experience simple, transparent, and customer-friendly.",
  },
];

const importantPoints = [
  "Return requests must be made within the specified return period.",
  "Products must be unused and returned in original condition with packaging.",
  "Refund or replacement depends on product inspection after return.",
  "Shipping charges may or may not be refundable depending on the case.",
  "Incorrect or incomplete return details may delay processing.",
];

const ReturnPolicyDetails = () => {
  return (
    <div className="space-y-10">
      {/* Intro */}
      <div className="rounded-3xl border border-emerald-100 bg-linear-to-r from-emerald-50 via-white to-green-50 p-6 md:p-8">
        <h3 className="text-xl font-bold text-gray-900 md:text-2xl">
          Hassle-Free Returns
        </h3>
        <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
          We aim to provide a smooth and transparent return experience. Please
          review the conditions, timelines, and process carefully before
          initiating a return request.
        </p>
      </div>

      {/* Sections */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {returnSections.map((section) => (
          <div
            key={section.id}
            className="group rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100">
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
          Important Return Notes
        </h3>

        <div className="mt-5 space-y-4">
          {importantPoints.map((point, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm"
            >
              <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-emerald-600" />
              <p className="text-sm leading-7 text-gray-700 md:text-base">
                {point}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Closing */}
      <div className="rounded-3xl bg-slate-900 p-6 text-white md:p-8">
        <h3 className="text-xl font-bold md:text-2xl">
          Simple & Transparent Return Process
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-300 md:text-base">
          We strive to make returns easy and fair for all customers. By following
          the guidelines mentioned above, you can ensure a smooth return
          experience with minimal delays.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
            Easy Returns
          </span>
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
            Fast Processing
          </span>
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
            Customer Friendly
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReturnPolicyDetails;