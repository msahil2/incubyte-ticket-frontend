import type { CoverVariant, Event } from "@/types";
import type { EventItem } from "@/types/event";

/** The API has no cover image, so pick one of the 6 variants from the id (stable, never changes). */
export function coverFor(id: string): CoverVariant {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return ((hash % 6) + 1) as CoverVariant;
}

/** "Jawaharlal Nehru Stadium, Delhi" -> "Delhi". No comma -> empty string. */
export function cityFromVenue(venue: string): string {
  const parts = venue.split(",").map((p) => p.trim()).filter(Boolean);
  return parts.length > 1 ? parts[parts.length - 1] : "";
}

/** API event -> your UI Event. Optional fields the API doesn't have are left undefined. */
export function toEvent(e: EventItem): Event {
  const sold = e.totalSeats - e.seatsAvailable;
  return {
    id: e.id,
    code: e.code,
    title: e.name,
    category: e.category,
    cover: coverFor(e.id),
    startsAt: e.dateTime,
    venue: e.venue,
    city: cityFromVenue(e.venue),
    price: e.ticketPrice,
    totalSeats: e.totalSeats,
    seatsLeft: e.seatsAvailable,
    // used by the "popularity" sort: percentage of seats already sold
    popularity: e.totalSeats > 0 ? Math.round((sold / e.totalSeats) * 100) : 0,
  };
}