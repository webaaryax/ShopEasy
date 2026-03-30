import React from "react";
import EditProductForm from "../components/editProduct/EditProductForm.jsx";

const EditProductPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Edit Product
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Product details, media, pricing aur specifications update karo.
          </p>
        </div>

        <EditProductForm />
      </div>
    </div>
  );
};

export default EditProductPage;