import React from "react";
import FAQList from "../components/FAQ/FAQList.jsx";

const FAQPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* HERO SECTION */}
      <div className="bg-linear-to-r from-indigo-600 to-purple-600 py-16 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-lg md:text-xl text-indigo-100">
          Find answers to common questions about our services
        </p>
      </div>

      {/* FAQ CONTENT */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        
        <div className="bg-white shadow-lg rounded-3xl p-6 md:p-10 border border-gray-100">
          
          {/* Section Heading */}
          <div className="mb-8 text-center">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
              Need Help? We’ve Got You Covered
            </h2>
            <p className="mt-2 text-gray-500">
              Browse through the most asked questions by our customers
            </p>
          </div>

          {/* FAQ LIST */}
          <div className="space-y-4">
            <FAQList />
          </div>

        </div>
      </div>

      {/* SUPPORT SECTION */}
      <div className="text-center pb-12 px-4">
        <p className="text-gray-600">
          Still have questions?
        </p>
        <button className="mt-4 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition">
          Contact Support
        </button>
      </div>

    </div>
  );
};

export default FAQPage;