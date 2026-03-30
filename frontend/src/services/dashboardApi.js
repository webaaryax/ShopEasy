import api from "./api";

export const getDashboardOverviewApi = () => {
  return api.get("/dashboard/overview");
};

export const getLowStockProductsApi = (params) => {
  return api.get("/dashboard/low-stock", { params });
};

export const getRecentOrdersApi = (params) => {
  return api.get("/dashboard/recent-orders", { params });
};

export const getSalesChartApi = (params) => {
  return api.get("/dashboard/sales-chart", { params });
};