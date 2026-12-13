export const EVENT_CATEGORIES = ["concert", "conference", "sports", "theatre"] as const;
export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export interface EventItem {
  id: string;
  code: string;
  name: string;
  venue: string;
  category: EventCategory;
  dateTime: string; // ISO UTC
  ticketPrice: number;
  seatsAvailable: number;
  totalSeats: number;
  createdAt: string;
  updatedAt: string;
}

export interface Paginated<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
}

export interface EventSearchFilters {
  name?: string;
  venue?: string;
  category?: EventCategory | "";
  startDate?: string; // YYYY-MM-DD
  endDate?: string;
  minPrice?: string;
  maxPrice?: string;
  page?: number;
  limit?: number;
}

export interface CreateEventPayload {
  code: string;
  name: string;
  venue: string;
  category: EventCategory;
  dateTime: string; // ISO
  ticketPrice: number;
  seatsAvailable: number;
}

export type UpdateEventPayload = Partial<CreateEventPayload>;

export interface BookingResult {
  id: string;
  user: string;
  event: { id: string; name: string; dateTime: string };
  tickets: number;
  ticketPriceAtBooking: number;
  totalPrice: number;
  bookedAt: string;
  status: "confirmed" | "cancelled";
}