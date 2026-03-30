import api from "./api";

export const createOrderApi = (orderData) => {
  return api.post("/orders", orderData);
};

export const getMyOrdersApi = () => {
  return api.get("/orders/my-orders");
};

export const getOrderByIdApi = (id) => {
  return api.get(`/orders/${id}`);
};

export const cancelMyOrderApi = (id, data) => {
  return api.put(`/orders/${id}/cancel`, data);
};

export const getOrdersApi = (params) => {
  return api.get("/orders", { params });
};

export const updateOrderStatusApi = (id, data) => {
  return api.put(`/orders/${id}/status`, data);
};