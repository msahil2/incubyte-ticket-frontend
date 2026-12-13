
import { apiFetch } from "../../client";
import { saveAuth } from "./authStorage";

import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
} from "@/types/auth";

export const registerRequest = async (
  payload: RegisterPayload
) => {
  const response = await apiFetch<AuthResponse>(
    "/api/v1/auth/register",
    {
      method: "POST",
      body: payload,
      auth: false,
    }
  );

  saveAuth({
    accessToken: response.token.accessToken,
    refreshToken: response.token.refreshToken,
    user: response.user,
  });
}

export const loginRequest = async (
  payload: LoginPayload
): Promise<AuthResponse> => {
  const response = await apiFetch<AuthResponse>(
    "/api/v1/auth/login",
    {
      method: "POST",
      body: payload,
      auth: false,
    }
  );

  saveAuth({
    accessToken: response.token.accessToken,
    refreshToken: response.token.refreshToken,
    user: response.user,
  });

  return response;
};
