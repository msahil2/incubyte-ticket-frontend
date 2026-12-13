import type { AuthUser } from "@/types/auth";

const TOKEN_KEY = "etb_token";
const USER_KEY = "etb_user";
const isBrowser = () => typeof window !== "undefined";

export const getToken = (): string | null =>
  isBrowser() ? localStorage.getItem(TOKEN_KEY) : null;

export const getStoredUser = (): AuthUser | null => {
  if (!isBrowser()) return null;
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) ?? "null");
  } catch {
    return null;
  }
};

export const saveAuth = ({ token, user }: { token: string; user: AuthUser }) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearAuth = () => {
  if (!isBrowser()) return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};