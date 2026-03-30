import React from "react";
import {
  BadgeIndianRupee,
  RotateCcw,
  ShieldCheck,
  Clock3,
  PackageCheck,
  AlertCircle,
  Mail,
  Phone,
  FileText,
} from "lucide-react";

const refundSteps = [
  {
    title: "Refund Request Raise Karein",
    description:
      "Agar aapko product me issue milta hai, to order receive karne ke baad allowed time ke andar refund request submit karein.",
    icon: FileText,
  },
  {
    title: "Verification Process",
    description:
      "Hamari support team request ko verify karegi. Zarurat padne par product images, video ya issue details maangi ja sakti hain.",
    icon: ShieldCheck,
  },
  {
    title: "Approval & Pickup",
    description:
      "Request approve hone ke baad reverse pickup ya return instructions provide ki jayengi.",
    icon: PackageCheck,
  },
  {
    title: "Refund Process",
    description:
      "Product inspection complete hone ke baad refund original payment method ya wallet/account me process kiya jayega.",
    icon: BadgeIndianRupee,
  },
];

const policyCards = [
  {
    title: "Refund Eligibility",
    description:
      "Refund sirf un orders par applicable hoga jo damaged, defective, wrong item delivered, ya eligible cancellation conditions ke under aate hain.",
    icon: ShieldCheck,
  },
  {
    title: "Refund Window",
    description:
      "Refund request product delivery ke 3 se 7 din ke andar raise karni hogi, category ke hisaab se timeline change ho sakti hai.",
    icon: Clock3,
  },
  {
    title: "Return Condition",
    description:
      "Product original condition, tags, accessories, invoice aur original packaging ke saath hona chahiye.",
    icon: PackageCheck,
  },
  {
    title: "Non-Refundable Items",
    description:
      "Personal care, customized products, innerwear, perishable items, downloadable products ya used items refund ke liye eligible nahi hote.",
    icon: AlertCircle,
  },
];

const refundPoints = [
  "Damaged ya defective product receive hua ho",
  "Wrong product ya wrong size/color deliver hua ho",
  "Order cancel ho gaya ho lekin amount deduct ho gaya ho",
  "Prepaid order deliver nahi hua ho aur merchant taraf se failure confirm ho",
];

const nonRefundPoints = [
  "Product use kiya gaya ho ya worn/washed ho",
  "Original tags, seals, accessories missing ho",
  "Return/refund request allowed timeline ke baad submit ki gayi ho",
  "Customized ya made-to-order product ho",
  "Digital/downloadable/service-based item ho",
];

const RefundPolicyDetails = () => {
  return (
    <section className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-[0_20px_80px_rgba(15,23,42,0.08)]">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-slate-200 bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative z-10 max-w-4xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur">
            <RotateCcw className="h-4 w-4" />
            Customer Support & Refund Information
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Refund Policy
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-200 sm:text-base">
            Hamari priority customer satisfaction hai. Agar aapko kisi order me
            issue aata hai, to is page par aapko refund eligibility, timelines,
            process aur important terms ki complete information milegi.
          </p>
        </div>
      </div>

      <div className="px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
        {/* Top cards */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {policyCards.map((item, index) => {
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

        {/* Main content */}
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {/* Left */}
          <div className="space-y-8 lg:col-span-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900">
                Refund Kin Cases Me Milega?
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Neeche diye gaye common situations me refund request accept ki
                ja sakti hai, subject to verification:
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {refundPoints.map((point, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4"
                  >
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <ShieldCheck className="h-3.5 w-3.5" />
                    </div>
                    <p className="text-sm leading-6 text-slate-700">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900">
                Refund Kin Cases Me Nahi Milega?
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Kuch categories aur situations me refund applicable nahi hota:
              </p>

              <div className="mt-6 space-y-4">
                {nonRefundPoints.map((point, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-2xl border border-rose-100 bg-rose-50 p-4"
                  >
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-600 text-white">
                      <AlertCircle className="h-3.5 w-3.5" />
                    </div>
                    <p className="text-sm leading-6 text-slate-700">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900">
                Refund Process Kaise Hota Hai?
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Refund workflow simple aur transparent rakha gaya hai:
              </p>

              <div className="mt-8 space-y-5">
                {refundSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={index}
                      className="flex gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-5"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-slate-200 px-2 text-xs font-bold text-slate-800">
                            {index + 1}
                          </span>
                          <h3 className="text-base font-semibold text-slate-900">
                            {step.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
              <h3 className="text-xl font-bold">Important Notes</h3>
              <div className="mt-5 space-y-4 text-sm leading-6 text-slate-200">
                <p>
                  Refund processing time usually <span className="font-semibold text-white">5-10 business days</span> hota hai,
                  lekin bank/payment gateway ke hisaab se thoda vary kar sakta
                  hai.
                </p>
                <p>
                  COD orders ka refund generally bank transfer, wallet, ya store
                  credit ke through process kiya ja sakta hai.
                </p>
                <p>
                  Shipping charges, convenience fees ya non-refundable payment
                  charges kuch cases me refund nahi hote.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Support Contact
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Refund ya return se related kisi bhi help ke liye hamari support
                team se contact karein.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Email Support
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      support@example.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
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
            </div>

            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Policy Reminder
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Refund approval product inspection, order status, category rules
                aur policy validation ke baad hi final hota hai.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RefundPolicyDetails;