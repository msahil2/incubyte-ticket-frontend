import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-6xl font-bold gradient-text">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-gray-900">Page not found</h1>
      <p className="mt-2 text-gray-500">The page you’re looking for doesn’t exist or has moved.</p>
      <Link href="/events" className="mt-6">
        <Button>Browse events</Button>
      </Link>
    </div>
  );
}
