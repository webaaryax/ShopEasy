import React from "react";
import { ArrowUpDown } from "lucide-react";

const ProductSortingDropdown = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="hidden rounded-xl bg-gray-100 p-3 text-gray-600 sm:block">
        <ArrowUpDown className="h-4 w-4" />
      </div>

      <div className="w-full sm:w-64">
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Sort By
        </label>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="name_asc">Name: A to Z</option>
          <option value="name_desc">Name: Z to A</option>
          <option value="rating_desc">Top Rated</option>
        </select>
      </div>
    </div>
  );
};

export default ProductSortingDropdown;