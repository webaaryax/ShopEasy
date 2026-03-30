import React from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  ShieldCheck,
  Scale,
  CreditCard,
  Truck,
  RefreshCcw,
  AlertTriangle,
  Lock,
  Gavel,
  Mail,
  Phone,
} from "lucide-react";

const overviewCards = [
  {
    title: "User Agreement",
    description:
      "By accessing and using our website, you agree to follow all terms, policies, and applicable laws.",
    icon: FileText,
  },
  {
    title: "Secure Usage",
    description:
      "We aim to provide a safe shopping experience, but users must also use the platform responsibly.",
    icon: ShieldCheck,
  },
  {
    title: "Fair Policies",
    description:
      "Our terms are designed to protect both customers and the business in a transparent manner.",
    icon: Scale,
  },
  {
    title: "Order & Payment Rules",
    description:
      "Orders, payments, cancellations, returns, and refunds are subject to the conditions listed below.",
    icon: CreditCard,
  },
];

const termSections = [
  {
    title: "Acceptance of Terms",
    icon: FileText,
    points: [
      "By using Shop Easy, you confirm that you have read, understood, and agreed to these Terms and Conditions.",
      "If you do not agree with any part of these terms, please do not use the website or services.",
      "We may update these terms from time to time without prior notice, and continued use means acceptance of the updated terms.",
    ],
  },
  {
    title: "Use of Website",
    icon: ShieldCheck,
    points: [
      "You agree to use this website only for lawful purposes.",
      "You must not misuse the website, attempt unauthorized access, or interfere with its functionality.",
      "Providing false account, order, or payment information is strictly prohibited.",
    ],
  },
  {
    title: "Products & Pricing",
    icon: CreditCard,
    points: [
      "We try our best to display accurate product details, pricing, images, and availability.",
      "Prices and stock may change at any time without prior notice.",
      "In case of an obvious pricing or product information error, we reserve the right to cancel or refuse the order.",
    ],
  },
  {
    title: "Orders & Cancellations",
    icon: Truck,
    points: [
      "Placing an order does not guarantee acceptance. Orders may be cancelled due to stock issues, payment failure, or verification problems.",
      "We reserve the right to cancel suspicious or bulk orders at our discretion.",
      "Customers may request cancellation only within the allowed cancellation period, if applicable.",
    ],
  },
  {
    title: "Returns & Refunds",
    icon: RefreshCcw,
    points: [
      "Returns and refunds are governed by our Return Policy and Refund Policy.",
      "Only eligible products and cases will qualify for return or refund processing.",
      "Refund timelines may vary based on payment method, product category, and verification outcome.",
    ],
  },
  {
    title: "User Account Responsibility",
    icon: Lock,
    points: [
      "You are responsible for maintaining the confidentiality of your account credentials.",
      "Any activity performed through your account will be treated as authorized by you unless reported otherwise.",
      "Please notify us immediately if you suspect unauthorized account access.",
    ],
  },
  {
    title: "Limitation of Liability",
    icon: AlertTriangle,
    points: [
      "Shop Easy will not be liable for indirect, incidental, or consequential damages resulting from use of the website or services.",
      "We do not guarantee uninterrupted, error-free, or virus-free access at all times.",
      "Our liability, where legally applicable, will be limited to the value of the related order or transaction.",
    ],
  },
  {
    title: "Governing Law",
    icon: Gavel,
    points: [
      "These terms will be governed by and interpreted under the applicable laws of India.",
      "Any disputes arising from use of this website will be subject to the jurisdiction of the competent courts.",
    ],
  },
];

const quickLinks = [
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Shipping Policy", path: "/shipping-policy" },
  { label: "Return Policy", path: "/return-policy" },
  { label: "Refund Policy", path: "/refund-policy" },
  { label: "Contact Us", path: "/contact" },
];

const TermsAndConditionsDetails = () => {
  return (
    <section className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-[0_20px_80px_rgba(15,23,42,0.08)]">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-slate-200 bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 max-w-4xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur">
            <FileText className="h-4 w-4" />
            Legal Information & Platform Rules
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Terms & Conditions
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-200 sm:text-base">
            These Terms & Conditions explain the rules, rights, responsibilities,
            and policies that apply when you use Shop Easy and place orders on
            our platform.
          </p>
        </div>
      </div>

      <div className="px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
        {/* Overview Cards */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {overviewCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-8 lg:col-span-2">
            {termSections.map((section, index) => {
              const Icon = section.icon;

              return (
                <div
                  key={index}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="w-full">
                      <h2 className="text-2xl font-bold text-slate-900">
                        {section.title}
                      </h2>

                      <div className="mt-5 space-y-4">
                        {section.points.map((point, pointIndex) => (
                          <div
                            key={pointIndex}
                            className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4"
                          >
                            <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                              {pointIndex + 1}
                            </div>
                            <p className="text-sm leading-6 text-slate-700">
                              {point}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
              <h3 className="text-xl font-bold">Important Notice</h3>
              <p className="mt-3 text-sm leading-6 text-slate-200">
                By continuing to browse or shop on Shop Easy, you agree to our
                website policies, operational rules, and related legal terms.
              </p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200">
                We recommend that users also read the Privacy Policy, Return
                Policy, Refund Policy, and Shipping Policy for a complete
                understanding of our services.
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">Quick Links</h3>

              <div className="mt-5 space-y-3">
                {quickLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.path}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
                  >
                    <span>{link.label}</span>
                    <span>→</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Contact Support
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                For questions regarding legal terms, orders, refunds, or account
                usage, please contact our support team.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Email Support
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      support@shopeasy.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Phone Support
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      +91 98765 43210
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/contact"
                className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsAndConditionsDetails;