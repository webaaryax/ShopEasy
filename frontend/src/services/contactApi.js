import api from "./api";

export const createContactMessageApi = (data) => {
  return api.post("/contact", data);
};

export const getContactMessagesApi = (params) => {
  return api.get("/contact", { params });
};

export const getContactMessageByIdApi = (id) => {
  return api.get(`/contact/${id}`);
};

export const replyToContactMessageApi = (id, data) => {
  return api.post(`/contact/${id}/reply`, data);
};

export const deleteContactMessageApi = (id) => {
  return api.delete(`/contact/${id}`);
};