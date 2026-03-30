import React from "react";
import TermsAndConditionsDetails from "../components/TermsAndConditions/TermsAndConditionsDetails.jsx";

const TermsAndConditionsPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-100 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <TermsAndConditionsDetails />
      </div>
    </div>
  );
};

export default TermsAndConditionsPage;