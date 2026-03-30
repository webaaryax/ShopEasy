import React from "react";
import { Mail, MapPin, Phone, Truck } from "lucide-react";

const AddressDetails = ({ billingAddress, shippingAddress }) => {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <AddressCard
        title="Billing Address"
        icon={<MapPin className="h-5 w-5 text-gray-700" />}
        address={billingAddress}
      />

      <AddressCard
        title="Shipping Address"
        icon={<Truck className="h-5 w-5 text-gray-700" />}
        address={shippingAddress}
      />
    </div>
  );
};

export default AddressDetails;

const AddressCard = ({ title, icon, address }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-gray-100 p-3">{icon}</div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">Customer address information</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
          <p className="text-base font-semibold text-gray-900">
            {address?.fullName || "—"}
          </p>
          <p className="mt-2 text-sm leading-7 text-gray-600">
            {address?.addressLine1 || "—"}
            {address?.addressLine2 ? `, ${address.addressLine2}` : ""}
            <br />
            {address?.city || "—"}, {address?.state || "—"} -{" "}
            {address?.postalCode || "—"}
            <br />
            {address?.country || "—"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <InfoChip
            icon={<Mail className="h-4 w-4" />}
            label="Email"
            value={address?.email || "—"}
          />
          <InfoChip
            icon={<Phone className="h-4 w-4" />}
            label="Phone"
            value={address?.phone || "—"}
          />
        </div>
      </div>
    </div>
  );
};

const InfoChip = ({ icon, label, value }) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-3">
      <div className="rounded-xl bg-white p-2 text-gray-600">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-500">{label}</p>
        <p className="truncate text-sm font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  );
};