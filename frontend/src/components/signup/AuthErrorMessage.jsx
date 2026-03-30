import React from "react";
import { AlertTriangle } from "lucide-react";

const AuthErrorMessage = ({ message }) => {
  if (!message) return null;

  return (
    <div className="mb-4 flex items-start gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-red-200">
      <AlertTriangle size={18} className="mt-0.5" />
      <p className="text-sm">{message}</p>
    </div>
  );
};

export default AuthErrorMessage;