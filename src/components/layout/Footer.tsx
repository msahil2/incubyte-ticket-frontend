import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { CATEGORIES, CATEGORY_KEYS } from "@/lib/constants";

const QUICK_LINKS = [
  { href: "/events", label: "Browse Events" },
  { href: "/bookings/new", label: "Book Tickets" },
  { href: "/bookings", label: "My Bookings" },
  { href: "/profile", label: "My Profile" },
];

const linkClass = "transition-all hover:text-white";

export function Footer() {
  return (
    <footer className="mt-auto bg-gray-900 text-white">
      <Container className="py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4">
              <Logo tone="dark" />
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Discover and book amazing events. Your gateway to unforgettable experiences.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Categories</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {CATEGORY_KEYS.map((key) => (
                <li key={key}>
                  <Link href={`/events?category=${key}`} className={linkClass}>
                    {CATEGORIES[key].pluralLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Account</h4>
            <p className="mb-3 text-sm text-gray-400">
              Sign in to book tickets, view your reservations and manage events.
            </p>
            <Link
              href="/auth"
              className="inline-flex rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold transition-all hover:bg-brand-700"
            >
              Sign in or create account
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-6 sm:flex-row">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} EventHub. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
