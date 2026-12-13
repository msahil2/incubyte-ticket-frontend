import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { CATEGORIES, CATEGORY_KEYS } from "@/lib/constants";

const QUICK_LINKS = [
  { href: "/events", label: "Browse Events" },
  { href: "/bookings", label: "My Bookings" },
  { href: "/profile", label: "My Profile" },
  { href: "#", label: "Help Center" },
];

const LEGAL_LINKS = ["Privacy Policy", "Terms of Service", "Cookie Policy"];

const SOCIALS = [
  { label: "Twitter", icon: Twitter },
  { label: "Instagram", icon: Instagram },
  { label: "Facebook", icon: Facebook },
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
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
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
            <h4 className="mb-4 font-semibold">Stay Connected</h4>
            <p className="mb-3 text-sm text-gray-400">Subscribe for event updates</p>
            <form className="flex gap-2" action="#">
              <input
                type="email"
                aria-label="Email address"
                placeholder="Your email"
                className="flex-1 rounded-xl border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-brand-500"
              />
              <button type="submit" className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold transition-all hover:bg-brand-700">
                Join
              </button>
            </form>
            <div className="mt-4 flex gap-3">
              {SOCIALS.map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-all hover:bg-gray-700 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-6 sm:flex-row">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} EventHub. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-500">
            {LEGAL_LINKS.map((label) => (
              <a key={label} href="#" className={linkClass}>{label}</a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
