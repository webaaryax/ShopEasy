import VerifyEmailFrom from '../components/verifyemail/VerifyEmailFrom'
import React from "react";
import { MailCheck, ShieldCheck, Timer, Sparkles } from "lucide-react";

const VerifyEmailPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-4 py-8 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
            <Sparkles size={16} />
            Verify your email
          </div>

          <h1 className="mt-6 text-3xl font-bold leading-tight lg:text-4xl">
            Complete your email verification securely
          </h1>

          <p className="mt-4 text-sm leading-7 text-slate-300">
            Email par bheja gaya 6-digit verification code enter karke apna
            account verify karo.
          </p>

          <div className="mt-8 grid gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex gap-3">
                <div className="rounded-xl bg-blue-500/15 p-3 text-blue-300">
                  <MailCheck size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">Code sent to email</h3>
                  <p className="text-sm text-slate-300">
                    Verification code tumhare registered email par bheja gaya hai.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex gap-3">
                <div className="rounded-xl bg-purple-500/15 p-3 text-purple-300">
                  <Timer size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">10 minute validity</h3>
                  <p className="text-sm text-slate-300">
                    Verification code sirf 10 minute tak valid rahega.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex gap-3">
                <div className="rounded-xl bg-emerald-500/15 p-3 text-emerald-300">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">Secure verification</h3>
                  <p className="text-sm text-slate-300">
                    Verified hone ke baad profile me status update ho jayega.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <VerifyEmailFrom />
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;