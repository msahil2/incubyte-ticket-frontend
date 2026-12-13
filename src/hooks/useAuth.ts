"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { loginRequest, registerRequest } from "@/api/domains/auth";
import {
  AUTH_CHANGED_EVENT,
  clearAuth,
  getStoredUser,
  getToken,
} from "@/api/domains/auth/authStorage";
import type { AuthResponse, AuthUser } from "@/types/auth";

export const authKeys = { user: ["auth", "user"] as const };

const readSession = (): AuthUser | null => (getToken() ? getStoredUser() : null);

export function useAuth() {
  const qc = useQueryClient();
  const [isReady, setIsReady] = useState(false);

  const { data: user } = useQuery<AuthUser | null>({
    queryKey: authKeys.user,
    queryFn: () => readSession(),
    enabled: false,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  useEffect(() => {
    qc.setQueryData(authKeys.user, readSession());
    setIsReady(true);

    const syncSession = () => qc.setQueryData(authKeys.user, readSession());
    const onUnauthorized = () => {
      qc.clear();
      qc.setQueryData(authKeys.user, null);
    };

    window.addEventListener(AUTH_CHANGED_EVENT, syncSession);
    window.addEventListener("storage", syncSession);
    window.addEventListener("auth:unauthorized", onUnauthorized);

    return () => {
      window.removeEventListener(AUTH_CHANGED_EVENT, syncSession);
      window.removeEventListener("storage", syncSession);
      window.removeEventListener("auth:unauthorized", onUnauthorized);
    };
  }, [qc]);

  return {
    user: user ?? null,
    isReady,
    isAuthenticated: !!user && !!getToken(),
    isAdmin: user?.role === "admin",
  };
}

function useOnAuthSuccess() {
  const qc = useQueryClient();

  // The session is already persisted by the auth API. This only refreshes the
  // in-memory user so the UI updates immediately, and tolerates a missing
  // payload instead of crashing on destructuring.
  return (data: AuthResponse | undefined) => {
    if (!data?.user) return;
    qc.setQueryData(authKeys.user, data.user);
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
