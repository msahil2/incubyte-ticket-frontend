import Link from "next/link";
import { Ticket } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** "light" = dark text for light backgrounds, "dark" = white text for dark backgrounds. */
  tone?: "light" | "dark";
  size?: "md" | "lg";
  withText?: boolean;
  href?: string;
}

export function Logo({ tone = "light", size = "md", withText = true, href = "/events" }: LogoProps) {
  const large = size === "lg";
  return (
    <Link href={href} className="flex items-center gap-2" aria-label="EventHub home">
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-brand-400 to-purple-600",
          large ? "h-12 w-12 rounded-2xl" : "h-9 w-9 rounded-xl",
        )}
      >
        <Ticket className={cn("text-white", large ? "h-7 w-7" : "h-5 w-5")} />
      </div>
      {withText && (
        <span className={cn("font-display text-xl font-bold", tone === "light" ? "text-gray-900" : "text-white")}>
          Event<span className={tone === "light" ? "text-brand-600" : "text-brand-400"}>Hub</span>
        </span>
      )}
    </Link>
  );
}
