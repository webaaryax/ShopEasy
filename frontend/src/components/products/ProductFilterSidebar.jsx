import React from "react";
import { SlidersHorizontal, RotateCcw } from "lucide-react";

const categoryOptions = [
  "Fashion",
  "Electronics",
  "Beauty",
  "Home & Living",
  "Books",
  "Footwear",
  "Accessories",
];

const priceOptions = [
  { label: "All Prices", value: "" },
  { label: "Under ₹500", value: "0-500" },
  { label: "₹500 - ₹1000", value: "500-1000" },
  { label: "₹1000 - ₹5000", value: "1000-5000" },
  { label: "Above ₹5000", value: "5000-above" },
];

const ProductFilterSidebar = ({
  filters,
  onChange,
  onReset,
}) => {
  const handlePriceChange = (value) => {
    if (!value) {
      onChange("minPrice", "");
      onChange("maxPrice", "");
      return;
    }

    if (value === "5000-above") {
      onChange("minPrice", "5000");
      onChange("maxPrice", "");
      return;
    }

    const [min, max] = value.split("-");
    onChange("minPrice", min || "");
    onChange("maxPrice", max || "");
  };

  const currentPriceValue = (() => {
    const min = filters.minPrice || "";
    const max = filters.maxPrice || "";

    if (!min && !max) return "";
    if (min === "5000" && !max) return "5000-above";
    return `${min}-${max}`;
  })();

  return (
    <aside className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-gray-100 p-3">
            <SlidersHorizontal className="h-5 w-5 text-gray-700" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
            <p className="text-sm text-gray-500">Refine your products</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <div className="space-y-8">
        <FilterSection title="Category">
          <RadioOption
            name="category"
            label="All Categories"
            checked={!filters.category}
            onChange={() => onChange("category", "")}
          />

          {categoryOptions.map((item) => (
            <RadioOption
              key={item}
              name="category"
              label={item}
              checked={filters.category === item}
              onChange={() => onChange("category", item)}
            />
          ))}
        </FilterSection>

        <FilterSection title="Price">
          {priceOptions.map((item) => (
            <RadioOption
              key={item.label}
              name="price"
              label={item.label}
              checked={currentPriceValue === item.value}
              onChange={() => handlePriceChange(item.value)}
            />
          ))}
        </FilterSection>

        <FilterSection title="Availability">
          <RadioOption
            name="stock"
            label="All Products"
            checked={!filters.stock}
            onChange={() => onChange("stock", "")}
          />
          <RadioOption
            name="stock"
            label="In Stock"
            checked={filters.stock === "in"}
            onChange={() => onChange("stock", "in")}
          />
          <RadioOption
            name="stock"
            label="Out of Stock"
            checked={filters.stock === "out"}
            onChange={() => onChange("stock", "out")}
          />
        </FilterSection>

        <FilterSection title="Featured">
          <RadioOption
            name="featured"
            label="All"
            checked={filters.isFeatured === ""}
            onChange={() => onChange("isFeatured", "")}
          />
          <RadioOption
            name="featured"
            label="Featured Only"
            checked={filters.isFeatured === "true"}
            onChange={() => onChange("isFeatured", "true")}
          />
        </FilterSection>
      </div>
    </aside>
  );
};

export default ProductFilterSidebar;

const FilterSection = ({ title, children }) => (
  <div>
    <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900">
      {title}
    </h4>
    <div className="space-y-3">{children}</div>
  </div>
);

const RadioOption = ({ name, label, checked, onChange }) => {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-gray-200 px-4 py-3 transition hover:bg-gray-50">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 border-gray-300 text-gray-900 focus:ring-gray-400"
      />
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </label>
  );
};