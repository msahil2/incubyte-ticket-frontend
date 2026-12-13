import { ApiError, apiFetch } from "../../client";
import { saveAuth } from "./authStorage";
import type {
  AuthResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from "@/types/auth";

/**
 * The backend returns `{ user, token: { accessToken, refreshToken } }`.
 * Accept `tokens` and flat token fields too so a small backend change cannot
 * silently store `undefined` in localStorage again.
 */
type RawAuthResponse = {
  user?: AuthUser;
  token?: Partial<{ accessToken: string; refreshToken: string }>;
  tokens?: Partial<{ accessToken: string; refreshToken: string }>;
  accessToken?: string;
  refreshToken?: string;
};

const normalizeAuthResponse = (raw: RawAuthResponse | null | undefined): AuthResponse => {
  const tokens = raw?.token ?? raw?.tokens ?? raw;
  const accessToken = tokens?.accessToken;
  const refreshToken = tokens?.refreshToken;

  if (!raw?.user || !accessToken || !refreshToken) {
    throw new ApiError(
      500,
      "INVALID_AUTH_RESPONSE",
      "The server did not return authentication tokens. Make sure the backend is running and up to date."
    );
  }

  return {
    user: raw.user,
    token: { accessToken, refreshToken },
  };
};

const postAuth = async (
  path: string,
  payload: LoginPayload | RegisterPayload
): Promise<AuthResponse> => {
  const raw = await apiFetch<RawAuthResponse>(path, {
    method: "POST",
    body: payload,
    auth: false,
  });

  const auth = normalizeAuthResponse(raw);

  // Persist here, exactly once. The mutation's onSuccess only syncs the cache,
  // so a missing return value can never wipe a valid session.
  saveAuth({
    accessToken: auth.token.accessToken,
    refreshToken: auth.token.refreshToken,
    user: auth.user,
  });

  return auth;
};

export const registerRequest = (payload: RegisterPayload) =>
  postAuth("/api/v1/auth/register", payload);

export const loginRequest = (payload: LoginPayload) =>
  postAuth("/api/v1/auth/login", payload);
