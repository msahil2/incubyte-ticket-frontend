"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { SubmitEvent } from "react";
import { Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";
import { GitHubIcon, GoogleIcon } from "@/components/icons/BrandIcons";

export function LoginForm() {
  const router = useRouter();

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/events");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Email Address"
        type="email"
        name="email"
        autoComplete="email"
        required
        placeholder="you@example.com"
        icon={<Mail className="h-5 w-5" />}
      />
      <Input
        label="Password"
        type="password"
        name="password"
        autoComplete="current-password"
        required
        placeholder="••••••••"
        icon={<Lock className="h-5 w-5" />}
      />

      <div className="flex items-center justify-between">
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" name="remember" className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500" />
          <span className="text-sm text-gray-600">Remember me</span>
        </label>
        <Link href="#" className="text-sm font-medium text-brand-600 hover:text-brand-700">
          Forgot password?
        </Link>
      </div>

      <Button type="submit" variant="gradient" size="lg" fullWidth className="hover:-translate-y-0.5">
        Sign In
      </Button>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-4 text-gray-400">or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="py-2.5 font-medium">
          <GoogleIcon className="h-5 w-5" /> Google
        </Button>
        <Button variant="outline" className="py-2.5 font-medium">
          <GitHubIcon className="h-5 w-5" /> GitHub
        </Button>
      </div>
    </form>
  );
}
