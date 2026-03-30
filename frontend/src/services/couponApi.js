import api from "./api";

export const createCouponApi = (couponData) => {
  return api.post("/coupons", couponData);
};

export const getCouponsApi = (params) => {
  return api.get("/coupons", { params });
};

export const getCouponByIdApi = (id) => {
  return api.get(`/coupons/${id}`);
};

export const updateCouponApi = (id, couponData) => {
  return api.put(`/coupons/${id}`, couponData);
};

export const deleteCouponApi = (id) => {
  return api.delete(`/coupons/${id}`);
};

export const applyCouponApi = (data) => {
  return api.post("/coupons/apply", data);
};