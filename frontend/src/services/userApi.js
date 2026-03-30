import api from "./api";

export const getProfileApi = async () => {
  const { data } = await api.get("/users/profile");
  return data;
};

export const updateProfileApi = async (formData) => {
  const { data } = await api.put("/users/profile", formData);
  return data;
};
export const getAdminUsersApi = async (page = 1) => {
  const { data } = await api.get(`/admin/users?page=${page}`);
  return data;
};

export const toggleBlockUserApi = async (userId) => {
  const { data } = await api.put(`/admin/users/${userId}/toggle-block`);
  return data;
};

export const toggleUserRoleApi = async (userId) => {
  const { data } = await api.put(`/admin/users/${userId}/toggle-role`);
  return data;
};