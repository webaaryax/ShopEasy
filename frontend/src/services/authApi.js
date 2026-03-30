import api from "./api";

export const signupUser = async (formData) => {
  const { data } = await api.post("/auth/signup", formData);
  return data;
};
export const loginUser = async (formData) => {
  const { data } = await api.post("/auth/login", formData);
  return data;
};
export const sendForgotPasswordOtpApi = async (formData) => {
  const { data } = await api.post("/auth/forgot-password/send-otp", formData);
  return data;
};

export const verifyForgotPasswordOtpApi = async (formData) => {
  const { data } = await api.post("/auth/forgot-password/verify-otp", formData);
  return data;
};

export const resetPasswordWithOtpApi = async (formData) => {
  const { data } = await api.post("/auth/forgot-password/reset-password", formData);
  return data;
};