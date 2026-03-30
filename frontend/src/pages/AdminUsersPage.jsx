
import React, { useEffect, useState } from "react";
import {
  Users,
  ShieldCheck,
  ShieldX,
  UserCog,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import {
  getAdminUsersApi,
  toggleBlockUserApi,
  toggleUserRoleApi,
} from "../services/userApi.js";
import Pagination from "../components/adminUsers/Pagination.jsx";
import UserList from "../components/adminUsers/UserList.jsx";

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    totalUsers: 0,
  });
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchUsers = async (page = 1) => {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminUsersApi(page);

      if (data?.success) {
        setUsers(data.users || []);
        setPagination({
          page: data.pagination?.page || 1,
          totalPages: data.pagination?.totalPages || 1,
          totalUsers: data.pagination?.totalUsers || 0,
        });
      } else {
        setError(data?.message || "Failed to fetch users");
      }
    } catch (error) {
      setError(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong while fetching users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(1);
  }, []);

  const handlePageChange = (page) => {
    if (page < 1 || page > pagination.totalPages) return;
    fetchUsers(page);
  };

  const handleToggleBlock = async (userId) => {
    try {
      setActionLoadingId(userId);
      setError("");
      setSuccessMessage("");

      const data = await toggleBlockUserApi(userId);

      if (data?.success) {
        setSuccessMessage(data.message || "User status updated successfully");
        fetchUsers(pagination.page);
      } else {
        setError(data?.message || "Failed to update block status");
      }
    } catch (error) {
      setError(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong while updating block status"
      );
    } finally {
      setActionLoadingId("");
    }
  };

  const handleToggleRole = async (userId) => {
    try {
      setActionLoadingId(userId);
      setError("");
      setSuccessMessage("");

      const data = await toggleUserRoleApi(userId);

      if (data?.success) {
        setSuccessMessage(data.message || "User role updated successfully");
        fetchUsers(pagination.page);
      } else {
        setError(data?.message || "Failed to update user role");
      }
    } catch (error) {
      setError(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong while updating user role"
      );
    } finally {
      setActionLoadingId("");
    }
  };

  const adminCount = users.filter((user) => user.role === "admin").length;
  const blockedCount = users.filter((user) => user.isBlocked).length;
  const activeCount = users.filter((user) => !user.isBlocked).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-4 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
                <Users size={16} />
                User Management
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                Manage all users professionally
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Yahan se admin users ko view, block/unblock, aur promote/demote
                kar sakta hai.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
              10 users per page
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-3 inline-flex rounded-xl bg-blue-500/15 p-3 text-blue-300">
                <Users size={20} />
              </div>
              <h3 className="text-sm text-slate-300">Total Users</h3>
              <p className="mt-2 text-3xl font-bold">{pagination.totalUsers}</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-3 inline-flex rounded-xl bg-emerald-500/15 p-3 text-emerald-300">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-sm text-slate-300">Active Users</h3>
              <p className="mt-2 text-3xl font-bold">{activeCount}</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-3 inline-flex rounded-xl bg-red-500/15 p-3 text-red-300">
                <ShieldX size={20} />
              </div>
              <h3 className="text-sm text-slate-300">Blocked Users</h3>
              <p className="mt-2 text-3xl font-bold">{blockedCount}</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-3 inline-flex rounded-xl bg-amber-500/15 p-3 text-amber-300">
                <UserCog size={20} />
              </div>
              <h3 className="text-sm text-slate-300">Admins On This Page</h3>
              <p className="mt-2 text-3xl font-bold">{adminCount}</p>
            </div>
          </div>
        </div>

        {error ? (
          <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            <div className="flex items-start gap-2">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          </div>
        ) : null}

        {successMessage ? (
          <div className="mb-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            <div className="flex items-start gap-2">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              <span>{successMessage}</span>
            </div>
          </div>
        ) : null}

        <UserList
          users={users}
          loading={loading}
          actionLoadingId={actionLoadingId}
          onToggleBlock={handleToggleBlock}
          onToggleRole={handleToggleRole}
          currentPage={pagination.page}
          itemsPerPage={10}
        />

        <Pagination
          currentPage={pagination.page}
          totalPages={pagination.totalPages || 1}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default AdminUsersPage;
