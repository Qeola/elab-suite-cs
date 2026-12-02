"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosInstance, { updateToken } from "@/utils/api/axios";
import { useAuthStore, type AuthUser } from "@/utils/stores/authStore";

export type AuthResponse = {
  message?: string;
  token?: string;
  access?: string;
  access_token?: string;
  refresh?: string;
  user?: AuthUser;
  data?: AuthUser | { token?: string; user?: AuthUser };
  [key: string]: unknown;
};

export type LoginCredentials = { email: string; password: string };
export type RegisterCredentials = { name: string; company_name: string; email: string; password: string };
export type EmailPayload = { email: string };
export type ResetPasswordPayload = { token?: string | string[]; password: string; confirm_password: string };
export type VerifyEmailPayload = { token: string | string[] };

const authPrefix = process.env.NEXT_PUBLIC_AUTH_PREFIX || "/auth";

async function authRequest<TPayload, TResponse extends AuthResponse>(
  path: string,
  payload: TPayload,
): Promise<TResponse> {
  const response = await axiosInstance.post<TResponse>(`${authPrefix}${path}`, payload);
  return response.data;
}

function getAuthToken(response: AuthResponse) {
  if (typeof response.token === "string") return response.token;
  if (typeof response.access_token === "string") return response.access_token;
  if (typeof response.access === "string") return response.access;
  if (typeof response.data === "object" && response.data && "token" in response.data) {
    return typeof response.data.token === "string" ? response.data.token : null;
  }
  return null;
}

function getAuthUser(response: AuthResponse): AuthUser | null {
  if (response.user) return response.user;
  if (typeof response.data === "object" && response.data && "user" in response.data) {
    return (response.data.user as AuthUser) ?? null;
  }
  return typeof response.data === "object" && response.data ? (response.data as AuthUser) : null;
}

export function useLoginMutation() {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationKey: ["auth", "login"],
    mutationFn: (payload: LoginCredentials) => authRequest("/login", payload),
    onSuccess: (response) => {
      const token = getAuthToken(response);
      if (token) {
        updateToken(token);
        setAuth(token, getAuthUser(response));
      }
    },
  });
}

export function useRegisterMutation() {
  return useMutation({
    mutationKey: ["auth", "register"],
    mutationFn: (payload: RegisterCredentials) => authRequest("/register", payload),
  });
}

export function useForgotPasswordMutation() {
  return useMutation({
    mutationKey: ["auth", "forgot-password"],
    mutationFn: (payload: EmailPayload) => authRequest("/forgot-password", payload),
  });
}

export function useResetPasswordMutation() {
  return useMutation({
    mutationKey: ["auth", "reset-password"],
    mutationFn: (payload: ResetPasswordPayload) => {
      const token = Array.isArray(payload.token) ? payload.token[0] : payload.token;
      return authRequest(`/reset-password/${token || ""}`, {
        password: payload.password,
        confirm_password: payload.confirm_password,
        token,
      });
    },
  });
}

export function useVerifyEmailMutation() {
  return useMutation({
    mutationKey: ["auth", "verify-email"],
    mutationFn: (payload: VerifyEmailPayload) => {
      const token = Array.isArray(payload.token) ? payload.token[0] : payload.token;
      return authRequest(`/verify-email/${token || ""}`, { token });
    },
  });
}

export function useResendVerificationMutation() {
  return useMutation({
    mutationKey: ["auth", "resend-verification"],
    mutationFn: (payload: EmailPayload) => authRequest("/resend-verification-email", payload),
  });
}

export function useLogoutMutation() {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["auth", "logout"],
    mutationFn: async () => {
      await axiosInstance.post(`${authPrefix}/logout`);
    },
    onSuccess: () => {
      updateToken(null);
      clearAuth();
      queryClient.clear();
    },
  });
}

export function useCurrentUserQuery(enabled = true) {
  return useQuery({
    queryKey: ["auth", "current-user"],
    enabled,
    queryFn: async () => {
      const response = await axiosInstance.get<{ data?: AuthUser } & AuthUser>("/users/current-user");
      return response.data.data ?? response.data;
    },
  });
}
