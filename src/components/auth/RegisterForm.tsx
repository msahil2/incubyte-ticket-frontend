"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";

export function RegisterForm() {
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: create the account via your API, then redirect
    router.push("/events");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-3">
        <Input label="First Name" name="firstName" autoComplete="given-name" required placeholder="John" className="py-3" />
        <Input label="Last Name" name="lastName" autoComplete="family-name" required placeholder="Doe" className="py-3" />
      </div>
      <Input label="Email Address" type="email" name="email" autoComplete="email" required placeholder="you@example.com" className="py-3" />
      <Input label="Password" type="password" name="password" autoComplete="new-password" required minLength={8} placeholder="Min. 8 characters" className="py-3" />
      <Input label="Confirm Password" type="password" name="confirmPassword" autoComplete="new-password" required placeholder="Re-enter password" className="py-3" />

      <label className="flex cursor-pointer items-start gap-2">
        <input type="checkbox" name="terms" required className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500" />
        <span className="text-sm text-gray-600">
          I agree to the{" "}
          <Link href="#" className="font-medium text-brand-600 hover:underline">Terms of Service</Link> and{" "}
          <Link href="#" className="font-medium text-brand-600 hover:underline">Privacy Policy</Link>
        </span>
      </label>

      <Button type="submit" variant="gradient" size="lg" fullWidth>
        Create Account
      </Button>
    </form>
  );
}
