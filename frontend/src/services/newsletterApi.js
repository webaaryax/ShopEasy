import api from "./api";

export const subscribeNewsletterApi = (data) => {
  return api.post("/newsletter/subscribe", data);
};

export const getNewsletterSubscribersApi = (params) => {
  return api.get("/newsletter/subscribers", { params });
};

export const sendNewsletterToAllApi = (data) => {
  return api.post("/newsletter/send", data);
};

export const deleteSubscriberApi = (id) => {
  return api.delete(`/newsletter/subscribers/${id}`);
};

export const unsubscribeNewsletterApi = (token) => {
  return api.get(`/newsletter/unsubscribe/${token}`);
};