import type { AuthUser } from "@/types/auth";

const ACCESS_TOKEN_KEY = "etb_access_token";
const REFRESH_TOKEN_KEY = "etb_refresh_token";
const USER_KEY = "etb_user";

export const AUTH_CHANGED_EVENT = "auth:changed";

const isBrowser = () => typeof window !== "undefined";

const notifyAuthChanged = () => {
  if (isBrowser()) {
    window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
  }
};

/**
 * Older builds wrote the literal strings "undefined"/"null" into storage.
 * Treat those as missing so a broken session cannot look authenticated.
 */
const readStored = (key: string): string | null => {
  if (!isBrowser()) return null;

  const value = localStorage.getItem(key);
  return value && value !== "undefined" && value !== "null" ? value : null;
};

export const getToken = (): string | null => readStored(ACCESS_TOKEN_KEY);

export const getRefreshToken = (): string | null =>
  readStored(REFRESH_TOKEN_KEY);

export const getStoredUser = (): AuthUser | null => {
  const raw = readStored(USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AuthUser;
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

  if (!accessToken || !refreshToken) {
    throw new Error(
      "Cannot save the session: the server response is missing an access or refresh token."
    );
  }

  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  notifyAuthChanged();
};

export const updateAccessToken = (accessToken: string) => {
  if (!isBrowser() || !accessToken) return;

  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  notifyAuthChanged();
};

export const clearAuth = () => {
  if (!isBrowser()) return;

  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  notifyAuthChanged();
};
