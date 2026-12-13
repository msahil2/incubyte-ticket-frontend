"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { loginRequest, registerRequest } from "@/api/domains/auth";
import { saveAuth, clearAuth, getStoredUser, getToken } from "@/api/domains/auth/authStorage";
import type { AuthResponse, AuthUser } from "@/types/auth";

export const authKeys = { user: ["auth", "user"] as const };

export function useAuth() {
  const qc = useQueryClient();
  const [isReady, setIsReady] = useState(false);

  const { data: user } = useQuery<AuthUser | null>({
    queryKey: authKeys.user,
    queryFn: () => (getToken() ? getStoredUser() : null),
    enabled: false, // filled by the effect below and by login/register
    staleTime: Infinity,
    gcTime: Infinity,
  });

  useEffect(() => {
    qc.setQueryData(authKeys.user, getToken() ? getStoredUser() : null);
    setIsReady(true);

    const onUnauthorized = () => {
      qc.clear();
      qc.setQueryData(authKeys.user, null);
    };
    window.addEventListener("auth:unauthorized", onUnauthorized);
    return () => window.removeEventListener("auth:unauthorized", onUnauthorized);
  }, [qc]);

  return {
    user: user ?? null,
    isReady, // true once the stored session has been read (avoids hydration mismatch)
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
  };
}

function useOnAuthSuccess() {
  const qc = useQueryClient();
  return ({ token, user }: AuthResponse) => {
    saveAuth({ token, user });
    qc.setQueryData(authKeys.user, user);
  };
}

export const useLogin = () => {
  const onAuth = useOnAuthSuccess();
  return useMutation({ mutationFn: loginRequest, onSuccess: onAuth });
};

export const useRegister = () => {
  const onAuth = useOnAuthSuccess();
  return useMutation({ mutationFn: registerRequest, onSuccess: onAuth });
};

export function useLogout() {
  const qc = useQueryClient();
  return () => {
    clearAuth();
    qc.clear();
    qc.setQueryData(authKeys.user, null);
  };
}