import React from "react";
import { LogIn, ShieldCheck, Sparkles, UserCog } from "lucide-react";
import LoginForm from "../components/login/LoginForm.jsx";
import SocialLoginButtons from "../components/login/SocialLoginButtons.jsx";
import AuthErrorMessage from "@/components/login/AuthErrorMessage.jsx";

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 lg:grid-cols-2">
        <div className="relative hidden overflow-hidden lg:flex">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.20),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.18),transparent_30%)]" />
          <div className="relative z-10 flex w-full flex-col justify-between p-10 xl:p-14">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur">
                <Sparkles size={16} />
                Welcome back
              </div>

              <h1 className="mt-6 max-w-xl text-4xl font-bold leading-tight xl:text-5xl">
                Sign in to access your account and manage everything smoothly
              </h1>

              <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
                Secure login flow with role-based redirect for user and admin.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-blue-500/15 p-3 text-blue-300">
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Secure login</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      Protected authentication flow with JWT token support.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-purple-500/15 p-3 text-purple-300">
                    <UserCog size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Smart redirect</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      Admin goes to dashboard, user goes to homepage after login.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
          <div className="w-full max-w-xl rounded-3xl border border-slate-200/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="mb-8 text-center lg:text-left">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white lg:mx-0">
                <LogIn size={26} />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white">
                Login Account
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Enter your credentials to continue.
              </p>
            </div>
<AuthErrorMessage/>
            <LoginForm />
            <SocialLoginButtons />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;