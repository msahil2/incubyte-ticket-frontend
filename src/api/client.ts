import { clearAuth, getToken } from "./domains/auth/authStorage";

const BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080").replace(
  /\/+$/,
  ""
);

type ApiFetchOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  /** Attach the access token. Defaults to true. */
  auth?: boolean;
};

export class ApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

type ApiErrorBody = {
  message?: string;
  error?: {
    code?: string;
    message?: string;
  };
};

const isSessionFailure = (status: number, message: string) =>
  status === 401 || (status === 403 && message.trim().toLowerCase() === "forbidden");

const expireSession = () => {
  clearAuth();

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("auth:unauthorized"));
  }
};

export const apiFetch = async <T>(
  url: string,
  options: ApiFetchOptions = {}
): Promise<T> => {
  const { auth = true, body, headers: optionHeaders, ...requestOptions } = options;
  const token = auth ? getToken() : null;

  const headers = new Headers(optionHeaders);

  if (body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let response: Response;

  try {
    response = await fetch(`${BASE_URL}${url}`, {
      ...requestOptions,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      0,
      "NETWORK_ERROR",
      `Cannot reach the API at ${BASE_URL}. Make sure the backend is running.`
    );
  }

  if (response.status === 204) {
    return null as T;
  }

  const data = (await response.json().catch(() => null)) as
    | ApiErrorBody
    | T
    | null;

  if (!response.ok) {
    const errorBody = data as ApiErrorBody | null;
    const message =
      errorBody?.error?.message ??
      errorBody?.message ??
      `Request failed with status ${response.status}`;

    if (auth && isSessionFailure(response.status, message)) {
      expireSession();
    }

    throw new ApiError(
      response.status,
      errorBody?.error?.code ?? "REQUEST_FAILED",
      message
    );
  }

  return data as T;
};
