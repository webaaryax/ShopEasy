import React, { useEffect, useMemo, useState } from "react";

import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Package,
  Layers3,
  BadgeCheck,
  AlertTriangle,
  RefreshCcw,
} from "lucide-react";
import { deleteProductApi, getProductsApi } from "../services/productApi";
import Pagination from "../components/adminProducts/Pagination.jsx";
import ProductList from "../components/adminProducts/ProductList.jsx";

const LIMIT = 10;

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const [search, setSearch] = useState("");
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [featuredFilter, setFeaturedFilter] = useState("");

  const [loading, setLoading] = useState(false);
  const [deleteLoadingId, setDeleteLoadingId] = useState("");
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {
        page,
        limit: LIMIT,
        sort: "newest",
      };

      if (keyword.trim()) {
        params.keyword = keyword.trim();
      }

      if (statusFilter !== "") {
        params.isActive = statusFilter;
      }

      if (featuredFilter !== "") {
        params.isFeatured = featuredFilter;
      }

      const response = await getProductsApi(params);
      const data = response?.data;

      if (data?.success) {
        setProducts(data.products || []);
        setPage(data.page || 1);
        setPages(data.pages || 1);
        setTotalProducts(data.totalProducts || 0);
      } else {
        setError("Failed to load products");
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong while fetching products"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, keyword, statusFilter, featuredFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setKeyword(search);
  };

  const handleResetFilters = () => {
    setSearch("");
    setKeyword("");
    setStatusFilter("");
    setFeaturedFilter("");
    setPage(1);
  };

  const handleDeleteProduct = async (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) return;

    try {
      setDeleteLoadingId(product._id);
      await deleteProductApi(product._id);

      if (products.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        fetchProducts();
      }
    } catch (err) {
      alert(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to delete product"
      );
    } finally {
      setDeleteLoadingId("");
    }
  };

  const stats = useMemo(() => {
    const activeProducts = products.filter((item) => item.isActive).length;
    const featuredProducts = products.filter((item) => item.isFeatured).length;
    const outOfStockProducts = products.filter((item) => item.stock <= 0).length;

    return {
      activeProducts,
      featuredProducts,
      outOfStockProducts,
    };
  }, [products]);

  const displayProducts = useMemo(() => {
    if (!deleteLoadingId) return products;
    return products.map((item) =>
      item._id === deleteLoadingId ? { ...item, name: "Deleting..." } : item
    );
  }, [products, deleteLoadingId]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Admin Products
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Products ko manage karo, search karo, edit karo aur delete karo.
              </p>
            </div>

            <Link
              to="/admin/product/add"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              <Plus className="h-4 w-4" />
              Add Product
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Products"
            value={totalProducts}
            icon={<Package className="h-5 w-5" />}
          />
          <StatCard
            title="Active Products"
            value={stats.activeProducts}
            icon={<BadgeCheck className="h-5 w-5" />}
          />
          <StatCard
            title="Featured Products"
            value={stats.featuredProducts}
            icon={<Layers3 className="h-5 w-5" />}
          />
          <StatCard
            title="Out of Stock"
            value={stats.outOfStockProducts}
            icon={<AlertTriangle className="h-5 w-5" />}
          />
        </div>

        <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <form
              onSubmit={handleSearchSubmit}
              className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
            >
              <div className="xl:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Search Product
                </label>
                <div className="flex items-center rounded-2xl border border-gray-200 bg-white px-4">
                  <Search className="h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name, category, brand..."
                    className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setPage(1);
                    setStatusFilter(e.target.value);
                  }}
                  className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                >
                  <option value="">All</option>
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Featured
                </label>
                <select
                  value={featuredFilter}
                  onChange={(e) => {
                    setPage(1);
                    setFeaturedFilter(e.target.value);
                  }}
                  className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                >
                  <option value="">All</option>
                  <option value="true">Featured</option>
                  <option value="false">Not Featured</option>
                </select>
              </div>

              <div className="flex gap-3 xl:col-span-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                >
                  <Search className="h-4 w-4" />
                  Search
                </button>

                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  <RefreshCcw className="h-4 w-4" />
                  Reset
                </button>
              </div>
            </form>
          </div>

          {error ? (
            <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          ) : null}
        </div>

        <ProductList
          products={displayProducts}
          loading={loading}
          onDelete={handleDeleteProduct}
        />

        <Pagination
          page={page}
          pages={pages || 1}
          totalItems={totalProducts}
          limit={LIMIT}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
};

export default AdminProductsPage;

const StatCard = ({ title, value, icon }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
            {value}
          </h3>
        </div>
        <div className="rounded-2xl bg-gray-100 p-3 text-gray-700">{icon}</div>
      </div>
    </div>
  );
};
