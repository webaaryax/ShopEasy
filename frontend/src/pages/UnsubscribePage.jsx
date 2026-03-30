import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { unsubscribeNewsletterApi } from "../services/newsletterApi";

const UnsubscribePage = () => {
  const { token } = useParams();
  const [message, setMessage] = useState("Processing your request...");
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = async () => {
      try {
        const response = await unsubscribeNewsletterApi(token);

        if (response?.data?.success) {
          setMessage(response.data.message || "Unsubscribed successfully");
        } else {
          setError("Failed to unsubscribe");
        }
      } catch (err) {
        setError(
          err?.response?.data?.message ||
            err?.message ||
            "Invalid unsubscribe link"
        );
      }
    };

    unsubscribe();
  }, [token]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-xl rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900">Newsletter Preferences</h1>
        {error ? (
          <p className="mt-4 text-sm text-red-600">{error}</p>
        ) : (
          <p className="mt-4 text-sm text-gray-600">{message}</p>
        )}
      </div>
    </div>
  );
};

export default UnsubscribePage;