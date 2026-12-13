import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";
import { Logo } from "@/components/layout/Logo";

export const metadata: Metadata = { title: "Sign In" };

export default function AuthPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-hero p-4 py-12">
      <div className="w-full max-w-md animate-fade-in">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <Logo size="lg" withText={false} />
          </div>
          <h1 className="mb-2 font-display text-3xl font-bold text-white">Welcome to EventHub</h1>
          <p className="text-gray-400">Discover and book amazing events near you</p>
        </div>
        <AuthCard />
      </div>
    </div>
  );
}
