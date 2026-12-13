"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Bell, Calendar, ChevronDown, ClipboardList, LogOut, Menu, Settings, Ticket, User, X } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";
import { NAV_LINKS } from "@/lib/constants";
import { currentUser } from "@/lib/data";
import { cn } from "@/lib/utils";

const NAV_ICONS = { calendar: Calendar, ticket: Ticket, settings: Settings } as const;

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const fullName = `${currentUser.firstName} ${currentUser.lastName}`;
  const initials = `${currentUser.firstName[0]}${currentUser.lastName[0]}`;

  // Close menus on navigation
  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Close the profile dropdown on outside click / Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="nav-blur fixed inset-x-0 top-0 z-50 border-b border-gray-200/50 transition-all duration-300">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Logo />

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ href, label, icon }) => {
              const Icon = NAV_ICONS[icon];
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all hover:bg-brand-50 hover:text-brand-600",
                    isActive(href) ? "bg-brand-50 font-semibold text-brand-600" : "text-gray-600",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-lg p-2 text-gray-500 transition-all hover:bg-brand-50 hover:text-brand-600"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            </button>

            {/* Profile dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                className="flex items-center gap-2 rounded-xl p-1.5 transition-all hover:bg-gray-100"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-purple-500 text-sm font-bold text-white">
                  {initials}
                </div>
                <span className="hidden text-sm font-medium text-gray-700 sm:block">{fullName}</span>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>

              {menuOpen && (
                <div role="menu" className="absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-gray-100 bg-white py-2 shadow-xl">
                  <div className="border-b border-gray-100 px-4 py-3">
                    <p className="text-sm font-semibold text-gray-900">{fullName}</p>
                    <p className="text-xs text-gray-500">{currentUser.email}</p>
                  </div>
                  <DropdownLink href="/profile" icon={User}>My Profile</DropdownLink>
                  <DropdownLink href="/bookings" icon={ClipboardList}>My Bookings</DropdownLink>
                  <div className="mt-1 border-t border-gray-100 pt-1">
                    <DropdownLink href="/auth" icon={LogOut} danger>Sign Out</DropdownLink>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white md:hidden">
          <div className="space-y-1 px-4 py-3">
            {[...NAV_LINKS, { href: "/profile", label: "Profile" }].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-600"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

function DropdownLink({
  href,
  icon: Icon,
  danger,
  children,
}: {
  href: string;
  icon: typeof User;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      role="menuitem"
      className={cn(
        "flex w-full items-center gap-3 px-4 py-2.5 text-sm transition-all",
        danger ? "text-red-600 hover:bg-red-50" : "text-gray-700 hover:bg-brand-50 hover:text-brand-600",
      )}
    >
      <Icon className="h-4 w-4" />
      {children}
    </Link>
  );
}
