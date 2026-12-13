import { getToken, clearAuth } from "./domains/auth/authStorage";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export class ApiError extends Error {
  status: number;
  code: string;
  details?: { field: string; issue: string }[];

  constructor(status: number, code: string, message: string, details?: ApiError["details"]) {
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

export async function apiFetch<T = unknown>(
  path: string,
  { method = "GET", body, headers = {}, auth = true }: FetchOptions = {}
): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(auth && token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) return null as T;

  let data: any = null;
  try {
    data = await res.json();
  } catch (error) {
    console.error(error);
  }

  if (!res.ok) {
    const err = data?.error ?? {};
    if (res.status === 401 && auth && err.code === "UNAUTHORIZED") {
      clearAuth();
      window.dispatchEvent(new Event("auth:unauthorized"));
    }
    throw new ApiError(res.status, err.code ?? "UNKNOWN", err.message ?? "Request failed", err.details);
  }
  return data as T;
}