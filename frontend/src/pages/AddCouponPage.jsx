import React from "react";
import AddCouponForm from "../components/addCoupon/AddCouponForm.jsx";

const AddCouponPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Add New Coupon
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Discount coupon create karo aur order rules set karo.
          </p>
        </div>

        <AddCouponForm />
      </div>
    </div>
  );
};

export default AddCouponPage;
