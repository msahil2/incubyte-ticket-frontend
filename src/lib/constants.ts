import { Drama, Monitor, Music, Trophy, type LucideIcon } from "lucide-react";
import type { EventCategory } from "@/types/event";

export type CoverVariant = 1 | 2 | 3 | 4 | 5 | 6;

export const NAV_LINKS = [
  { href: "/events", label: "Events", icon: "calendar" },
  { href: "/bookings/new", label: "Book Tickets", icon: "booking" },
  { href: "/bookings", label: "My Bookings", icon: "ticket" },
  { href: "/admin", label: "Admin", icon: "settings", adminOnly: true },
] as const;

export interface CategoryMeta {
  label: string;
  pluralLabel: string;
  emoji: string;
  icon: LucideIcon;
  /** Text colour used on the translucent badge over a cover image. */
  badgeText: string;
  /** Chip colours used on the profile page. */
  chip: string;
}

export const CATEGORIES: Record<EventCategory, CategoryMeta> = {
  concert: {
    label: "Concert",
    pluralLabel: "Concerts",
    emoji: "🎵",
    icon: Music,
    badgeText: "text-purple-700",
    chip: "bg-purple-50 text-purple-700",
  },
  conference: {
    label: "Conference",
    pluralLabel: "Conferences",
    emoji: "💼",
    icon: Monitor,
    badgeText: "text-pink-700",
    chip: "bg-blue-50 text-blue-700",
  },
  sports: {
    label: "Sports",
    pluralLabel: "Sports",
    emoji: "⚽",
    icon: Trophy,
    badgeText: "text-blue-700",
    chip: "bg-green-50 text-green-700",
  },
  theatre: {
    label: "Theatre",
    pluralLabel: "Theatre",
    emoji: "🎭",
    icon: Drama,
    badgeText: "text-emerald-700",
    chip: "bg-pink-50 text-pink-700",
  },
};

export const CATEGORY_KEYS = Object.keys(CATEGORIES) as EventCategory[];

/** Full class names must appear literally so Tailwind can detect them. */
export const COVER_CLASSES: Record<CoverVariant, string> = {
  1: "bg-event-1",
  2: "bg-event-2",
  3: "bg-event-3",
  4: "bg-event-4",
  5: "bg-event-5",
  6: "bg-event-6",
};

export const SORT_OPTIONS = [
  { value: "date-asc", label: "Sort: Date ↑" },
  { value: "date-desc", label: "Sort: Date ↓" },
  { value: "price-asc", label: "Sort: Price ↑" },
  { value: "price-desc", label: "Sort: Price ↓" },
  { value: "popularity", label: "Sort: Popularity" },
] as const;
export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export const PRICE_OPTIONS = [
  { value: "any", label: "Any Price" },
  { value: "free", label: "Free" },
  { value: "0-50", label: "$0 - $50" },
  { value: "50-100", label: "$50 - $100" },
  { value: "100+", label: "$100+" },
] as const;
export type PriceValue = (typeof PRICE_OPTIONS)[number]["value"];
