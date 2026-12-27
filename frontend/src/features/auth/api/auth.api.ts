import apiClient from "@/lib/axios";

import type {
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  LoginResponse,
} from "../types/auth.types";

const AUTH_ENDPOINTS = {
  REGISTER: "/auth/register",
  LOGIN: "/auth/login",
  LOGOUT: "/auth/logout",
} as const;

export const authApi = {
  async register(
    payload: RegisterRequest,
  ): Promise<RegisterResponse> {
    const response =
      await apiClient.post<RegisterResponse>(
        AUTH_ENDPOINTS.REGISTER,
        payload,
      );

    return response.data;
  },

  async login(
    payload: LoginRequest,
  ): Promise<LoginResponse> {
    const response =
      await apiClient.post<LoginResponse>(
        AUTH_ENDPOINTS.LOGIN,
        payload,
      );

    return response.data;
  },

  async logout(): Promise<void> {
    await apiClient.post(
      AUTH_ENDPOINTS.LOGOUT,
    );
  },
};