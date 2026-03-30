import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const SocialAuthSuccessPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");
    const user = searchParams.get("user");

    if (!token || !user) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(decodeURIComponent(user));

      localStorage.setItem("token", token);
      localStorage.setItem("userInfo", JSON.stringify(parsedUser));

      if (parsedUser.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      navigate("/login");
    }
  }, [navigate, searchParams]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-lg">
        <h1 className="text-2xl font-bold text-gray-900">
          Logging you in...
        </h1>
        <p className="mt-3 text-sm text-gray-600">
          Please wait while we complete your social login.
        </p>
      </div>
    </div>
  );
};

export default SocialAuthSuccessPage;