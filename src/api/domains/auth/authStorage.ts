
import type { AuthUser } from "@/types/auth";

const ACCESS_TOKEN_KEY = "etb_access_token";
const REFRESH_TOKEN_KEY = "etb_refresh_token";
const USER_KEY = "etb_user";

const isBrowser = () => typeof window !== "undefined";

export const getToken = (): string | null =>
  isBrowser() ? localStorage.getItem(ACCESS_TOKEN_KEY) : null;

export const getRefreshToken = (): string | null =>
  isBrowser() ? localStorage.getItem(REFRESH_TOKEN_KEY) : null;

export const getStoredUser = (): AuthUser | null => {
  if (!isBrowser()) return null;

  try {
    return JSON.parse(localStorage.getItem(USER_KEY) ?? "null");
  } catch {
    return null;
  }
};

export const saveAuth = ({
  accessToken,
  refreshToken,
  user,
}: {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}) => {
  if (!isBrowser()) return;

  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const updateAccessToken = (accessToken: string) => {
  if (!isBrowser()) return;

  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
};

export const clearAuth = () => {
  if (!isBrowser()) return;

  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};
