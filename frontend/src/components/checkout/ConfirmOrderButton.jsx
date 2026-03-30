import React from "react";
import { Loader2, ShieldCheck } from "lucide-react";

const ConfirmOrderButton = ({ loading = false, paymentMethod = "cod", onClick }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <button
        type="button"
        onClick={onClick}
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-4 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <ShieldCheck className="h-4 w-4" />
            {paymentMethod === "cod" ? "Confirm Order" : "Proceed to Payment"}
          </>
        )}
      </button>

      <p className="mt-3 text-center text-xs leading-6 text-gray-500">
        By continuing, you confirm that your order details, address and payment method are correct.
      </p>
    </div>
  );
};

export default ConfirmOrderButton;