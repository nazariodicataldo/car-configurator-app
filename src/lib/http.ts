import { useAuthUserStore } from "@/features/auth/auth.store";
import axios from "axios";
import { myEnv } from "./myEnv";

export type Pagination = {
  totalItems: number;
  page: number;
  perPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type ApiResponse<T> = {
  success: boolean;
  data: T;
  timestamp: string;
  message: string;
  pagination?: Pagination;
};

export const http = axios.create({
  baseURL: myEnv.backendApiUrl,
});

http.interceptors.request.use(async (config) => {
  const token = useAuthUserStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
