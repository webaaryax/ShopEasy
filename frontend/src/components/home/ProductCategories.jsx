import React from "react";
import { Link } from "react-router-dom";
import {
  Laptop,
  Shirt,
  Home,
  Sparkles,
  BookOpen,
  Watch,
  Footprints,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    name: "Electronics",
    icon: <Laptop className="h-7 w-7" />,
    description: "Gadgets, devices and smart accessories",
  },
  {
    name: "Fashion",
    icon: <Shirt className="h-7 w-7" />,
    description: "Trending outfits and modern styles",
  },
  {
    name: "Home & Living",
    icon: <Home className="h-7 w-7" />,
    description: "Essentials for a better home setup",
  },
  {
    name: "Beauty",
    icon: <Sparkles className="h-7 w-7" />,
    description: "Skincare, wellness and self-care picks",
  },
  {
    name: "Books",
    icon: <BookOpen className="h-7 w-7" />,
    description: "Popular titles and useful reads",
  },
  {
    name: "Accessories",
    icon: <Watch className="h-7 w-7" />,
    description: "Everyday add-ons and style essentials",
  },
  {
    name: "Footwear",
    icon: <Footprints className="h-7 w-7" />,
    description: "Comfortable and stylish footwear choices",
  },
];

const ProductCategories = () => {
  return (
    <section>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
            Shop by Category
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
            Explore Our Main Categories
          </h2>
          <p className="mt-3 text-base leading-8 text-gray-600">
            Browse top product categories and discover the best picks for your
            lifestyle, work, fashion, and daily needs.
          </p>
        </div>

        <Link
          to="/products?page=1"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 transition hover:text-gray-900"
        >
          View All Products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/products?category=${encodeURIComponent(category.name)}&page=1`}
            className="group rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg"
          >
            <div className="inline-flex rounded-2xl bg-gray-100 p-4 text-gray-700 transition group-hover:bg-gray-900 group-hover:text-white">
              {category.icon}
            </div>

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              {category.name}
            </h3>

            <p className="mt-2 text-sm leading-7 text-gray-600">
              {category.description}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-700 transition group-hover:text-gray-900">
              Shop Category
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProductCategories;