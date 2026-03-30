import api from "./api";

export const createRazorpayOrderApi = (orderData) => {
  return api.post("/payments/razorpay/create-order", orderData);
};

export const verifyRazorpayPaymentApi = (paymentData) => {
  return api.post("/payments/razorpay/verify", paymentData);
};