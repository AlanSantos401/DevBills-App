import axios from "axios";
import * as SecureStore from "expo-secure-store";

export const api = axios.create({
  baseURL: "http://192.168.0.103:3001/api",
});

// 🔥 Interceptor automático
api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("jwtToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
