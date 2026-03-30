import React from "react";

const ShippingAddressForm = ({ formData, setFormData, errors = {} }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <InputField
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        error={errors.shipping_fullName}
      />
      <InputField
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.shipping_email}
      />
      <InputField
        label="Phone"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        error={errors.shipping_phone}
      />
      <InputField
        label="Country"
        name="country"
        value={formData.country}
        onChange={handleChange}
        error={errors.shipping_country}
      />
      <div className="md:col-span-2">
        <InputField
          label="Address Line 1"
          name="addressLine1"
          value={formData.addressLine1}
          onChange={handleChange}
          error={errors.shipping_addressLine1}
        />
      </div>
      <div className="md:col-span-2">
        <InputField
          label="Address Line 2"
          name="addressLine2"
          value={formData.addressLine2}
          onChange={handleChange}
        />
      </div>
      <InputField
        label="City"
        name="city"
        value={formData.city}
        onChange={handleChange}
        error={errors.shipping_city}
      />
      <InputField
        label="State"
        name="state"
        value={formData.state}
        onChange={handleChange}
        error={errors.shipping_state}
      />
      <InputField
        label="Postal Code"
        name="postalCode"
        value={formData.postalCode}
        onChange={handleChange}
        error={errors.shipping_postalCode}
      />
    </div>
  );
};

export default ShippingAddressForm;

const InputField = ({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm outline-none transition focus:ring-4 ${
          error
            ? "border-red-300 focus:border-red-400 focus:ring-red-100"
            : "border-gray-200 focus:border-gray-400 focus:ring-gray-100"
        }`}
      />
      {error ? <p className="mt-2 text-xs font-medium text-red-600">{error}</p> : null}
    </div>
  );
};