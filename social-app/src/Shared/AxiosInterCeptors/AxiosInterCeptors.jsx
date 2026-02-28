import axios from "axios";

export const axiosInterceptor = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL
})

axiosInterceptor.interceptors.request.use(
  config => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  error => Promise.reject(error)
);

axiosInterceptor.interceptors.response.use(
  response => response,
  error => Promise.reject(error)
);