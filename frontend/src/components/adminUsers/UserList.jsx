import React from "react";
import { Loader2, ShieldCheck, ShieldX, UserCog, UserRoundCog } from "lucide-react";

const UserList = ({
  users,
  loading,
  actionLoadingId,
  onToggleBlock,
  onToggleRole,
  currentPage,
  itemsPerPage = 10,
}) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-10 text-slate-300 shadow-2xl backdrop-blur-xl">
        <Loader2 size={22} className="mr-3 animate-spin" />
        Loading users...
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-white">
          <thead className="bg-white/10 text-xs uppercase tracking-[0.18em] text-slate-300">
            <tr>
              <th className="px-5 py-4">S.No</th>
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Email</th>
              <th className="px-5 py-4">Phone</th>
              <th className="px-5 py-4">Block/Unblock</th>
              <th className="px-5 py-4">Promote/Demote</th>
            </tr>
          </thead>

          <tbody>
            {users?.length > 0 ? (
              users.map((user, index) => {
                const serialNumber = (currentPage - 1) * itemsPerPage + index + 1;
                const isActionLoading = actionLoadingId === user._id;

                return (
                  <tr
                    key={user._id}
                    className="border-t border-white/10 transition hover:bg-white/5"
                  >
                    <td className="px-5 py-4 font-semibold text-slate-200">
                      {serialNumber}
                    </td>

                    <td className="px-5 py-4">
                      <div className="font-semibold text-white">{user.name}</div>
                      <div className="mt-1 text-xs text-slate-400">
                        {user.role === "admin" ? "Administrator" : "User"}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-slate-300">{user.email}</td>

                    <td className="px-5 py-4 text-slate-300">{user.phone}</td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => onToggleBlock(user._id)}
                        disabled={isActionLoading}
                        className={`inline-flex min-w-[130px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                          user.isBlocked
                            ? "bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                            : "bg-red-500/15 text-red-300 hover:bg-red-500/25"
                        } disabled:cursor-not-allowed disabled:opacity-70`}
                      >
                        {isActionLoading ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : user.isBlocked ? (
                          <ShieldCheck size={16} />
                        ) : (
                          <ShieldX size={16} />
                        )}
                        {user.isBlocked ? "Unblock" : "Block"}
                      </button>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => onToggleRole(user._id)}
                        disabled={isActionLoading}
                        className={`inline-flex min-w-[140px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                          user.role === "admin"
                            ? "bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
                            : "bg-blue-500/15 text-blue-300 hover:bg-blue-500/25"
                        } disabled:cursor-not-allowed disabled:opacity-70`}
                      >
                        {isActionLoading ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : user.role === "admin" ? (
                          <UserRoundCog size={16} />
                        ) : (
                          <UserCog size={16} />
                        )}
                        {user.role === "admin" ? "Demote" : "Promote"}
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" className="px-5 py-10 text-center text-slate-400">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;