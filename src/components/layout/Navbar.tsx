"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Calendar,
  CalendarPlus,
  ChevronDown,
  ClipboardList,
  LogOut,
  Menu,
  Settings,
  Ticket,
  User,
  X,
} from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";
import { NAV_LINKS } from "@/lib/constants";
import { useAuth, useLogout } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const NAV_ICONS = {
  calendar: Calendar,
  booking: CalendarPlus,
  ticket: Ticket,
  settings: Settings,
} as const;

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isReady, isAuthenticated, isAdmin } = useAuth();
  const logout = useLogout();

  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const fullName = user?.name ?? "";
  const initials = fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const navLinks = NAV_LINKS.filter(
    (link) => !("adminOnly" in link && link.adminOnly) || isAdmin,
  );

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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    setMobileOpen(false);
    router.replace("/auth");
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="nav-blur fixed inset-x-0 top-0 z-50 border-b border-gray-200/50 transition-all duration-300">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Logo />

          {/* Desktop nav */}
          {isAuthenticated && (
            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map(({ href, label, icon }) => {
                const Icon = NAV_ICONS[icon as keyof typeof NAV_ICONS];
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
          )}

          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <button
                type="button"
                aria-label="Notifications"
                className="relative hidden rounded-lg p-2 text-gray-500 transition-all hover:bg-brand-50 hover:text-brand-600 sm:block"
              >
                <Bell className="h-5 w-5" />
              </button>
            )}

            {isReady && !isAuthenticated && (
              <Link
                href="/auth"
                className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-brand-700"
              >
                Sign In
              </Link>
            )}

            {isAuthenticated && user && (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setMenuOpen((open) => !open)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  className="flex items-center gap-2 rounded-xl p-1.5 transition-all hover:bg-gray-100"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-purple-500 text-sm font-bold text-white">
                    {initials || "U"}
                  </div>
                  <span className="hidden text-sm font-medium text-gray-700 sm:block">
                    {fullName}
                  </span>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 z-50 mt-2 w-60 rounded-2xl border border-gray-100 bg-white py-2 shadow-xl"
                  >
                    <div className="border-b border-gray-100 px-4 py-3">
                      <p className="text-sm font-semibold text-gray-900">{fullName}</p>
                      <p className="truncate text-xs text-gray-500">{user.email}</p>
                      <p className="mt-1 inline-flex rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium capitalize text-brand-700">
                        {user.role}
                      </p>
                    </div>
                    <DropdownLink href="/profile" icon={User}>My Profile</DropdownLink>
                    <DropdownLink href="/bookings" icon={ClipboardList}>My Bookings</DropdownLink>
                    <DropdownLink href="/bookings/new" icon={CalendarPlus}>Book Tickets</DropdownLink>
                    {isAdmin && (
                      <DropdownLink href="/admin" icon={Settings}>Admin Dashboard</DropdownLink>
                    )}
                    <div className="mt-1 border-t border-gray-100 pt-1">
                      <DropdownButton icon={LogOut} onClick={handleLogout} danger>
                        Sign Out
                      </DropdownButton>
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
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
            {isAuthenticated ? (
              <>
                {navLinks.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-600"
                  >
                    {label}
                  </Link>
                ))}
                <Link
                  href="/profile"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-600"
                >
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-brand-600 hover:bg-brand-50"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

function DropdownLink({
  href,
  icon: Icon,
  children,
}: {
  href: string;
  icon: typeof User;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      role="menuitem"
      className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition-all hover:bg-brand-50 hover:text-brand-600"
    >
      <Icon className="h-4 w-4" />
      {children}
    </Link>
  );
}

function DropdownButton({
  icon: Icon,
  danger,
  onClick,
  children,
}: {
  icon: typeof User;
  danger?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 px-4 py-2.5 text-sm transition-all",
        danger
          ? "text-red-600 hover:bg-red-50"
          : "text-gray-700 hover:bg-brand-50 hover:text-brand-600",
      )}
    >
      <Icon className="h-4 w-4" />
      {children}
    </button>
  );
}
