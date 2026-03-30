import React from "react";
import { Headphones, Mail, Phone } from "lucide-react";

const CustomerServiceInfo = () => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-gray-100 p-3">
          <Headphones className="h-5 w-5 text-gray-700" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">Need Help?</h3>
          <p className="text-sm text-gray-500">
            Our customer support team is here to assist you.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InfoCard
          icon={<Mail className="h-4 w-4" />}
          title="Email Support"
          value="support@yourstore.com"
        />
        <InfoCard
          icon={<Phone className="h-4 w-4" />}
          title="Phone Support"
          value="+91 90000 00000"
        />
      </div>

      <p className="mt-4 text-xs leading-6 text-gray-500">
        Please keep your order ID ready when contacting customer service for
        faster support.
      </p>
    </div>
  );
};

export default CustomerServiceInfo;

const InfoCard = ({ icon, title, value }) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-4">
      <div className="rounded-xl bg-white p-2 text-gray-700">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-500">{title}</p>
        <p className="truncate text-sm font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  );
};