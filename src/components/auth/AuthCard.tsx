
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { useAuth, useLogin, useRegister } from "@/hooks/useAuth";
import { ApiError } from "@/api/client";
import { useForm } from "@/hooks/useForm";
import { createUserSchema } from "@/domains/user.z";

type Mode = "login" | "register";

const inputCls =
  "w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-gray-500 " +
  "outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30";

function getRedirectTarget(): string {
  const next = new URLSearchParams(window.location.search).get("next");

  return next && next.startsWith("/") && !next.startsWith("//")
    ? next
    : "/";
}

export function AuthCard() {
  const router = useRouter();

  const { isReady, isAuthenticated } = useAuth();
  const login = useLogin();
  const register = useRegister();

  const [mode, setMode] = useState<Mode>("login");
  const [clientError, setClientError] = useState<string | null>(null);

  const {
    form,
    error,
    setFormData,
  } = useForm(createUserSchema, {
    name: "",
    email: "",
    role: "user",
    password: "",
  });

  const mutation = mode === "login" ? login : register;

  const apiError =
    mutation.error instanceof ApiError
      ? mutation.error
      : null;

  const errorMessage =
    clientError ??
    apiError?.message ??
    (mutation.isError ? "Something went wrong" : null);

  useEffect(() => {
    if (isReady && isAuthenticated) {
      router.replace(getRedirectTarget());
    }
  }, [isReady, isAuthenticated, router]);

  const switchMode = (m: Mode) => {
    setMode(m);
    setClientError(null);
    login.reset();
    register.reset();
  };

  const onSuccess = () => {
    router.replace(getRedirectTarget());
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setClientError(null);

    const email = form.email.trim();
    const password = form.password;

    if (!email) {
      return setClientError("Email is required");
    }

    if (!password) {
      return setClientError("Password is required");
    }

    if (mode === "register") {
      const name = form.name.trim();

      if (name.length < 2) {
        return setClientError(
          "Name must be at least 2 characters"
        );
      }

      if (password.length < 8) {
        return setClientError(
          "Password must be at least 8 characters"
        );
      }

      register.mutate(
        {
          name,
          email,
          password,
        },
        {
          onSuccess,
        }
      );
    } else {
      login.mutate(
        {
          email,
          password,
        },
        {
          onSuccess,
        }
      );
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
      <div className="mb-6 grid grid-cols-2 rounded-lg bg-black/20 p-1 text-sm font-medium">
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => switchMode(m)}
            className={`rounded-md py-2 transition ${
              mode === m
                ? "bg-indigo-500 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {m === "login" ? "Sign in" : "Create account"}
          </button>
        ))}
      </div>

      <form
        onSubmit={submit}
        className="space-y-4"
        noValidate
      >
        {mode === "register" && (
          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-sm text-gray-300"
            >
              Full name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Asha Verma"
              value={form.name}
              onChange={setFormData}
              className={inputCls}
              required
            />
          </div>
        )}

        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm text-gray-300"
          >
            Email
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={setFormData}
            className={inputCls}
            required
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1 block text-sm text-gray-300"
          >
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            autoComplete={
              mode === "login"
                ? "current-password"
                : "new-password"
            }
            placeholder={
              mode === "register"
                ? "At least 8 characters"
                : "Your password"
            }
            value={form.password}
            onChange={setFormData}
            className={inputCls}
            required
          />
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300"
          >
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full rounded-lg bg-indigo-500 py-2.5 font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutation.isPending
            ? mode === "login"
              ? "Signing in…"
              : "Creating account…"
            : mode === "login"
              ? "Sign in"
              : "Create account"}
        </button>
      </form>
    </div>
  );
}
