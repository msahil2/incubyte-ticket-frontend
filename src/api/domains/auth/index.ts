import { apiFetch } from "../../client";
import type { AuthResponse, LoginPayload, RegisterPayload } from "@/types/auth";

export const registerRequest = (payload: RegisterPayload) =>
  apiFetch<AuthResponse>("/api/v1/auth/register", { method: "POST", body: payload, auth: false });

export const loginRequest = (payload: LoginPayload) =>
  apiFetch<AuthResponse>("/api/v1/auth/login", { method: "POST", body: payload, auth: false });