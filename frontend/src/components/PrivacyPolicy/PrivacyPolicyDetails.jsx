import React from "react";
import {
  Database,
  UserCheck,
  Shield,
  Cookie,
  Lock,
  Share2,
  Eye,
  Mail,
} from "lucide-react";

const privacySections = [
  {
    id: 1,
    title: "Information We Collect",
    icon: <Database size={22} />,
    content:
      "We may collect personal information such as your name, email address, phone number, shipping address, billing details, and order-related information when you create an account, place an order, contact us, or interact with our website.",
  },
  {
    id: 2,
    title: "How We Use Your Information",
    icon: <UserCheck size={22} />,
    content:
      "Your information is used to process orders, manage your account, provide customer support, improve our services, send important updates, and enhance your overall shopping experience. We may also use your data to prevent fraud and maintain platform security.",
  },
  {
    id: 3,
    title: "Data Protection & Security",
    icon: <Shield size={22} />,
    content:
      "We implement reasonable technical and organizational measures to protect your personal information against unauthorized access, misuse, loss, disclosure, or alteration. While no system can guarantee absolute security, we work continuously to keep your data safe.",
  },
  {
    id: 4,
    title: "Cookies & Tracking Technologies",
    icon: <Cookie size={22} />,
    content:
      "Our website may use cookies and similar technologies to improve site functionality, remember user preferences, analyze traffic, and provide a more personalized browsing experience. You may control cookies through your browser settings where applicable.",
  },
  {
    id: 5,
    title: "Payment Information",
    icon: <Lock size={22} />,
    content:
      "Payment-related information is handled securely through trusted payment service providers. We do not store sensitive payment details such as full card numbers, CVV, or banking credentials on our servers unless explicitly stated under a secure and compliant system.",
  },
  {
    id: 6,
    title: "Sharing of Information",
    icon: <Share2 size={22} />,
    content:
      "We may share limited information with trusted third-party partners such as payment gateways, shipping providers, analytics services, or technical vendors only when necessary for order fulfillment, website operations, legal compliance, or service improvement.",
  },
  {
    id: 7,
    title: "Your Rights & Choices",
    icon: <Eye size={22} />,
    content:
      "You may have the right to access, update, or request deletion of your personal information, subject to applicable laws and operational requirements. You can also contact us if you wish to modify account details or have concerns about your data.",
  },
  {
    id: 8,
    title: "Contact for Privacy Concerns",
    icon: <Mail size={22} />,
    content:
      "If you have any questions about this privacy policy or how your personal information is handled, you may contact our support team. We will make reasonable efforts to address your concerns in a timely and professional manner.",
  },
];

const importantNotes = [
  "We collect only the information necessary for providing our services and improving user experience.",
  "Your personal information is not sold to unauthorized third parties.",
  "Some data may be retained for legal, operational, security, or order-history purposes.",
  "You are responsible for providing accurate account and order information.",
  "This privacy policy may be updated from time to time to reflect service, legal, or business changes.",
];

const PrivacyPolicyDetails = () => {
  return (
    <div className="space-y-10">
      {/* Intro */}
      <div className="rounded-3xl border border-indigo-100 bg-linear-to-r from-indigo-50 via-white to-purple-50 p-6 md:p-8">
        <h3 className="text-xl font-bold text-gray-900 md:text-2xl">
          Your Privacy Matters
        </h3>
        <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
          We value your trust and are committed to protecting your personal
          information. This privacy policy explains what information we collect,
          how we use it, how we safeguard it, and the choices available to you
          as a user of our platform.
        </p>
      </div>

      {/* Main Sections */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {privacySections.map((section) => (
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
          Important Privacy Notes
        </h3>

        <div className="mt-5 space-y-4">
          {importantNotes.map((note, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm"
            >
              <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-indigo-600" />
              <p className="text-sm leading-7 text-gray-700 md:text-base">
                {note}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Closing */}
      <div className="rounded-3xl bg-slate-900 p-6 text-white md:p-8">
        <h3 className="text-xl font-bold md:text-2xl">
          Trust, Transparency, and Security
        </h3>
        <p className="mt-3 text-sm leading-7 text-slate-300 md:text-base">
          We are committed to maintaining a transparent privacy approach and
          implementing appropriate safeguards to protect user data. By using our
          website, you acknowledge and agree to the practices described in this
          privacy policy.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
            Secure Data Handling
          </span>
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
            Transparent Policy
          </span>
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
            User-Focused Privacy
          </span>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyDetails;