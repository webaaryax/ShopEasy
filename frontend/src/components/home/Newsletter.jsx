import React, { useState } from "react";
import { CheckCircle2, Loader2, Mail, XCircle } from "lucide-react";
import { subscribeNewsletterApi } from "../../services/newsletterApi";

const Newsletter = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setSuccess("");
    setError("");
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    try {
      setLoading(true);
      const response = await subscribeNewsletterApi(formData);

      if (response?.data?.success) {
        setSuccess(response.data.message || "Subscribed successfully");
        setFormData({ name: "", email: "" });
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to subscribe"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="p-8 sm:p-10">
          <div className="mb-4 inline-flex rounded-2xl bg-gray-100 p-3 text-gray-700">
            <Mail className="h-6 w-6" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Subscribe to Our Newsletter
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-gray-600">
            Get product updates, exclusive discounts, seasonal offers, and store
            announcements delivered directly to your inbox.
          </p>

          {success ? (
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-700">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <span className="text-sm font-medium">{success}</span>
            </div>
          ) : null}

          {error ? (
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
              <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <span className="text-sm font-medium">{error}</span>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
            />

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-2xl bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Subscribing...
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" />
                    Subscribe Now
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="bg-gray-900 p-8 text-white sm:p-10">
          <h3 className="text-2xl font-bold">Why Subscribe?</h3>
          <ul className="mt-6 space-y-4 text-sm leading-7 text-gray-300">
            <li>• Exclusive discounts and promotional campaigns</li>
            <li>• Early access to new arrivals and launches</li>
            <li>• Festive season deals and flash sales</li>
            <li>• Product recommendations and updates</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;