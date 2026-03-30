import React from "react";
import {
  UserCircle2,
  ShieldCheck,
  Mail,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import ProfileForm from "../components/profile/ProfileForm.jsx";

const ProfilePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white px-4 py-8">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* ================= LEFT SIDE (TEXT SECTION) ================= */}
        <div className="relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
            <Sparkles size={16} />
            Profile Overview
          </div>

          <h1 className="mt-6 text-3xl font-bold leading-tight lg:text-4xl">
            Manage your account settings and verification status
          </h1>

          <p className="mt-4 text-slate-300 text-sm leading-6">
            Yahan se aap apna profile manage kar sakte ho, verification status
            check kar sakte ho aur account ko secure bana sakte ho.
          </p>

          <div className="mt-8 grid gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex gap-3">
                <div className="bg-blue-500/15 p-3 rounded-xl text-blue-300">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">Verification System</h3>
                  <p className="text-sm text-slate-300">
                    Email aur phone verification clearly visible rahega.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex gap-3">
                <div className="bg-purple-500/15 p-3 rounded-xl text-purple-300">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">Email Protection</h3>
                  <p className="text-sm text-slate-300">
                    Email editable nahi hai, sirf verify kar sakte ho.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex gap-3">
                <div className="bg-emerald-500/15 p-3 rounded-xl text-emerald-300">
                  <PhoneCall size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">Phone Protection</h3>
                  <p className="text-sm text-slate-300">
                    Phone number secure hai, sirf verify action allowed hai.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= RIGHT SIDE (FORM) ================= */}
        <div>
          <ProfileForm />
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;