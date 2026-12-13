import type { EventCategory, EventItem } from "@/types/event";
import type { PriceValue, SortValue } from "@/lib/constants";

export type SeatTone = "available" | "low" | "sold-out";

export interface SeatStatus {
  tone: SeatTone;
  label: string;
  /** Pill classes for light backgrounds (cards). */
  pill: string;
  /** Badge classes for dark/cover backgrounds (event hero). */
  heroBadge: string;
}

const LOW_SEAT_THRESHOLD = 20;

/** "Jawaharlal Nehru Stadium, Delhi" -> "Delhi". No comma -> empty string. */
export function cityFromVenue(venue: string): string {
  const parts = venue
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  return parts.length > 1 ? parts[parts.length - 1] : "";
}

export function isEventStarted(event: Pick<EventItem, "dateTime">): boolean {
  return new Date(event.dateTime).getTime() <= Date.now();
}

export function isEventBookable(
  event: Pick<EventItem, "dateTime" | "seatsAvailable">,
): boolean {
  return !isEventStarted(event) && event.seatsAvailable > 0;
}

export function getSeatStatus(event: Pick<EventItem, "seatsAvailable">): SeatStatus {
  const { seatsAvailable } = event;

  if (seatsAvailable <= 0) {
    return {
      tone: "sold-out",
      label: "Sold Out",
      pill: "bg-red-50 text-red-600",
      heroBadge: "bg-red-500/90 text-white",
    };
  }
  if (seatsAvailable <= LOW_SEAT_THRESHOLD) {
    return {
      tone: "low",
      label: `${seatsAvailable} seats left`,
      pill: "bg-orange-50 text-orange-600",
      heroBadge: "bg-orange-500/90 text-white",
    };
  }
  return {
    tone: "available",
    label: `${seatsAvailable} seats left`,
    pill: "bg-green-50 text-green-600",
    heroBadge: "bg-green-500/90 text-white",
  };
}

export interface EventFilters {
  query: string;
  category: EventCategory | "all";
  price: PriceValue;
  sort: SortValue;
}

function matchesPrice(price: number, filter: PriceValue) {
  switch (filter) {
    case "free":
      return price === 0;
    case "0-50":
      return price <= 50;
    case "50-100":
      return price > 50 && price <= 100;
    case "100+":
      return price > 100;
    default:
      return true;
  }
}

/** Tickets sold so far — used as the popularity signal. */
const soldSeats = (e: EventItem) => e.totalSeats - e.seatsAvailable;

const time = (e: EventItem) => Date.parse(e.dateTime);

export function filterAndSortEvents(
  events: EventItem[],
  { query, category, price, sort }: EventFilters,
): EventItem[] {
  const q = query.trim().toLowerCase();

  const result = events.filter((e) => {
    if (category !== "all" && e.category !== category) return false;
    if (!matchesPrice(e.ticketPrice, price)) return false;
    if (!q) return true;
    return [e.name, e.venue, e.category, e.code].some((field) =>
      field.toLowerCase().includes(q),
    );
  });

  const sorted = [...result];
  switch (sort) {
    case "date-asc":
      sorted.sort((a, b) => time(a) - time(b));
      break;
    case "date-desc":
      sorted.sort((a, b) => time(b) - time(a));
      break;
    case "price-asc":
      sorted.sort((a, b) => a.ticketPrice - b.ticketPrice);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.ticketPrice - a.ticketPrice);
      break;
    case "popularity":
      sorted.sort((a, b) => soldSeats(b) - soldSeats(a));
      break;
  }
  return sorted;
}