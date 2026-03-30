import api from "./api";


export const getProductByIdApi = (id) => api.get(`/products/${id}`);


export const createProductApi = (formData) =>
  api.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateProductApi = (id, formData) =>
  api.put(`/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteProductApi = (id) => api.delete(`/products/${id}`);

export const deleteProductImageApi = (id, public_id) =>
  api.delete(`/products/${id}/image`, { data: { public_id } });

export const deleteProductVideoApi = (id, public_id) =>
  api.delete(`/products/${id}/video`, { data: { public_id } });

export const addProductReviewApi = (id, reviewData) =>
  api.post(`/products/${id}/reviews`, reviewData);

export const getProductsApi = (params) => {
  return api.get("/products", { params });
};

export const getProductBySlugApi = (slug) => {
  return api.get(`/products/slug/${slug}`);
};