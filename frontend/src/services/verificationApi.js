import api from "./api";

export const sendEmailVerificationCodeApi = async () => {
  const { data } = await api.post("/verify/email/send-code");
  return data;
};

export const verifyEmailCodeApi = async (formData) => {
  const { data } = await api.post("/verify/email/verify-code", formData);
  return data;
};

export const sendPhoneVerificationCodeApi = async () => {
  const { data } = await api.post("/verify/phone/send-code");
  return data;
};

export const verifyPhoneCodeApi = async (formData) => {
  const { data } = await api.post("/verify/phone/verify-code", formData);
  return data;
};
