import AddProductForm from "../components/addProduct/AddProductForm.jsx";
import React from "react";

const AddProductPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Add New Product
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Create a new product with images, videos, specifications, tags,
                and related products.
              </p>
            </div>
          </div>
        </div>

        <AddProductForm />
      </div>
    </div>
  );
};

export default AddProductPage;
