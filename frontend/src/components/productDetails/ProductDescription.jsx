import React from "react";
import { FileText } from "lucide-react";

const ProductDescription = ({ description, shortDescription }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-gray-100 p-3">
          <FileText className="h-5 w-5 text-gray-700" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Product Description</h2>
          <p className="text-sm text-gray-500">Detailed product information</p>
        </div>
      </div>

      {shortDescription ? (
        <p className="mb-4 text-sm font-medium leading-7 text-gray-700">
          {shortDescription}
        </p>
      ) : null}

      <div className="text-sm leading-8 text-gray-600">
        {description || "No detailed description available."}
      </div>
    </div>
  );
};

export default ProductDescription;