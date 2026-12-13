
import {
  getToken,
  getRefreshToken,
  updateAccessToken,
  clearAuth,
} from "./domains/auth/authStorage";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export class ApiError extends Error {
  status: number;
  code: string;
  details?: { field: string; issue: string }[];

  constructor(
    status: number,
    code: string,
    message: string,
    details?: ApiError["details"]
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

interface FetchOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
  auth?: boolean;
}

interface RefreshResponse {
  token: {
    accessToken: string;
    refreshToken?: string;
  };
}

let refreshPromise: Promise<string> | null = null;

const refreshAccessToken = async (): Promise<string> => {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    throw new Error("Refresh token not found");
  }

  const response = await fetch(
    `${BASE_URL}/api/v1/auth/refresh`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    }
  );

  if (!response.ok) {
    throw new Error("Token refresh failed");
  }

  const data: RefreshResponse = await response.json();

  if (!data.token?.accessToken) {
    throw new Error("Invalid refresh response");
  }

  updateAccessToken(data.token.accessToken);

  // If the backend rotates refresh tokens, save the new one too.
  if (data.token.refreshToken) {
    const currentRefreshToken = getRefreshToken();

    if (currentRefreshToken) {
      // See note below for refresh-token rotation handling.
    }
  }

  return data.token.accessToken;
};

export async function apiFetch<T = unknown>(
  path: string,
  {
    method = "GET",
    body,
    headers = {},
    auth = true,
  }: FetchOptions = {}
): Promise<T> {
  const makeRequest = async (token: string | null) => {
    return fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(auth && token
          ? { Authorization: `Bearer ${token}` }
          : {}),
        ...headers,
      },
      body:
        body !== undefined
          ? JSON.stringify(body)
          : undefined,
    });
  };

  let res = await makeRequest(auth ? getToken() : null);

  if (
    res.status === 401 &&
    auth
  ) {
    try {
      if (!refreshPromise) {
        refreshPromise = refreshAccessToken().finally(() => {
          refreshPromise = null;
        });
      }

      const newAccessToken = await refreshPromise;

      // Retry the original request once.
      res = await makeRequest(newAccessToken);
    } catch {
      clearAuth();

      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new Event("auth:unauthorized")
        );
      }

      throw new ApiError(
        401,
        "UNAUTHORIZED",
        "Session expired. Please login again."
      );
    }
  }

  if (res.status === 204) {
    return null as T;
  }

  let data: any = null;

  try {
    data = await res.json();
  } catch {
    // Response may not contain JSON.
  }

  if (!res.ok) {
    const err = data?.error ?? {};

    throw new ApiError(
      res.status,
      err.code ?? "UNKNOWN",
      err.message ?? "Request failed",
      err.details
    );
  }

  return data as T;
}
