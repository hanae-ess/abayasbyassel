import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
});

// Add token to all requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);
export const getProfile = () => API.get("/auth/me");
export const updateProfile = (data) => API.put("/auth/profile", data);

export const getAllProducts = (params) =>
  API.get("/products", { params });
export const getProduct = (id) => API.get(`/products/${id}`);
export const createProduct = (data) => API.post("/products", data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);

export const createOrder = (data) => API.post("/orders", data);
export const getOrders = () => API.get("/orders/user/my-orders");
export const getOrder = (id) => API.get(`/orders/${id}`);
export const getAllOrders = () => API.get("/orders");
export const updateOrder = (id, data) => API.put(`/orders/${id}`, data);
export const getOrderStats = () => API.get("/orders/stats/dashboard");

export const getAllUsers = () => API.get("/users");
export const getUser = (id) => API.get(`/users/${id}`);
export const updateUser = (id, data) => API.put(`/users/${id}`, data);
export const deleteUser = (id) => API.delete(`/users/${id}`);
export const getUserStats = () => API.get("/users/stats/dashboard");

export default API;
