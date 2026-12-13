"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

type Props = {
  children: ReactNode;
  /** Only allow users with the admin role. */
  adminOnly?: boolean;
};

export default function ProtectedRoute({ children, adminOnly = false }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const { isReady, isAuthenticated, isAdmin } = useAuth();

  useEffect(() => {
    if (!isReady) return;

    if (!isAuthenticated) {
      const next = encodeURIComponent(pathname || "/events");
      router.replace(`/auth?next=${next}`);
      return;
    }

    if (adminOnly && !isAdmin) {
      router.replace("/events");
    }
  }, [isReady, isAuthenticated, isAdmin, adminOnly, pathname, router]);

  if (!isReady || !isAuthenticated || (adminOnly && !isAdmin)) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
          {isReady ? "Checking your access…" : "Loading your session…"}
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
