import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8080/api",   // ← VERY IMPORTANT
  withCredentials: true
});

export default axiosInstance;
