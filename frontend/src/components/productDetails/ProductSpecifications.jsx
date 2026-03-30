import React from "react";
import { ClipboardList } from "lucide-react";

const ProductSpecifications = ({ specifications = [] }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-gray-100 p-3">
          <ClipboardList className="h-5 w-5 text-gray-700" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Specifications</h2>
          <p className="text-sm text-gray-500">Technical details and product attributes</p>
        </div>
      </div>

      {!specifications.length ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-sm font-medium text-gray-500">
          No specifications available.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-gray-200">
          {specifications.map((spec, index) => (
            <div
              key={`${spec.key}-${index}`}
              className={`grid grid-cols-1 gap-2 px-4 py-4 sm:grid-cols-[220px_minmax(0,1fr)] ${
                index !== specifications.length - 1 ? "border-b border-gray-100" : ""
              }`}
            >
              <div className="text-sm font-semibold text-gray-700">{spec.key}</div>
              <div className="text-sm text-gray-600">{spec.value}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductSpecifications;