export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  message: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}

export type UserRole = "staff" | "admin";

export type AccountStatus =
  | "pending"
  | "approved"
  | "rejected";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  status: AccountStatus;
}

export interface LoginResponse {
  message: string;
  user: AuthUser;
}

export interface ApiErrorResponse {
  message?: string;
  code?: string;
}