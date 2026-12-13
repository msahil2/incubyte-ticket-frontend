export const EVENT_CATEGORIES = ["concert", "conference", "sports", "theatre"] as const;

export type EventCategory = (typeof EVENT_CATEGORIES)[number];

/**
 * Event shape returned by the API.
 *
 * This is the only event type used by the UI. The API returns Mongo's `_id`,
 * so the API layer normalises it to `id` before it reaches components.
 */
export interface EventItem {
  id: string;
  code: string;
  name: string;
  venue: string;
  category: EventCategory;
  dateTime: string;
  ticketPrice: number;
  seatsAvailable: number;
  totalSeats: number;
  createdAt: string;
  updatedAt: string;
}

export interface Paginated<T> {
  message?: string;
  data: T[];
  page: number;
  limit: number;
  total: number;
}

export interface EventSearchFilters {
  search?: string;
  category?: EventCategory | "";
  page?: number;
  limit?: number;
}

export interface CreateEventPayload {
  code: string;
  name: string;
  venue: string;
  category: EventCategory;
  dateTime: string;
  ticketPrice: number;
  seatsAvailable: number;
  totalSeats: number;
}

export type UpdateEventPayload = Partial<CreateEventPayload>;

export interface BookingResult {
  id: string;
  user: string;
  eventId: string;
  tickets: number;
  ticketPriceAtBooking: number;
  totalPrice: number;
  bookedAt: string;
  status: "confirmed" | "cancelled";
  cancelledAt?: string;
}
