import { apiFetch } from "../../client";
import type {
  BookingResult,
  CreateEventPayload,
  EventItem,
  EventSearchFilters,
  Paginated,
  UpdateEventPayload,
} from "@/types/event";

const qs = (params: Record<string, string | number | undefined | null>) => {
  const s = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") s.set(k, String(v));
  });
  const str = s.toString();
  return str ? `?${str}` : "";
};

// GET /api/events
export const getEvents = (page = 1, limit = 20) =>
  apiFetch<Paginated<EventItem>>(`/api/v1/events${qs({ page, limit })}`);

// GET /api/events/search
export const searchEvents = (filters: EventSearchFilters) =>
  apiFetch<Paginated<EventItem>>(`/api/v1/events/search${qs({ ...filters })}`);

// POST /api/events (admin)
export const createEvent = (payload: CreateEventPayload) =>
  apiFetch<EventItem>("/api/v1/events", { method: "POST", body: payload });

// PUT /api/events/:id (admin)
export const updateEvent = ({ id, ...body }: UpdateEventPayload & { id: string }) =>
  apiFetch<EventItem>(`/api/v1/events/${id}`, { method: "PUT", body });

// DELETE /api/events/:id (admin) -> 204
export const deleteEvent = (id: string) =>
  apiFetch<null>(`/api/v1/events/${id}`, { method: "DELETE" });

// POST /api/events/:id/book
export const bookTickets = ({ id, tickets }: { id: string; tickets: number }) =>
  apiFetch<BookingResult>(`/api/v1/events/${id}/book`, { method: "POST", body: { tickets } });

// POST /api/events/:id/add-seats (admin)
export const addSeats = ({ id, seats }: { id: string; seats: number }) =>
  apiFetch<EventItem>(`/api/v1/events/${id}/add-seats`, { method: "POST", body: { seats } });