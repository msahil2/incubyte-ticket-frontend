"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  addSeats,
  bookTickets,
  createEvent,
  deleteEvent,
  getEventById,
  getEvents,
  searchEvents,
  updateEvent,
} from "@/api/domains/events";
import type { EventSearchFilters } from "@/types/event";

export const eventKeys = {
  all: ["events"] as const,
  list: (page: number, limit: number) =>
    [...eventKeys.all, "list", { page, limit }] as const,
  detail: (id: string) => [...eventKeys.all, "detail", id] as const,
  search: (filters: EventSearchFilters) =>
    [...eventKeys.all, "search", filters] as const,
};

// ---------- queries ----------
export function useEvents(page = 1, limit = 100, enabled = true) {
  return useQuery({
    queryKey: eventKeys.list(page, limit),
    queryFn: () => getEvents(page, limit),
    placeholderData: keepPreviousData,
    enabled,
  });
}

export function useSearchEvents(filters: EventSearchFilters, enabled = true) {
  return useQuery({
    queryKey: eventKeys.search(filters),
    queryFn: () => searchEvents(filters),
    placeholderData: keepPreviousData,
    enabled,
  });
}

export function useEvent(id: string) {
  return useQuery({
    queryKey: eventKeys.detail(id),
    queryFn: () => getEventById(id),
    enabled: !!id,
  });
}

// ---------- mutations ----------
function useInvalidateEvents() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: eventKeys.all });
}

export function useCreateEvent() {
  const invalidate = useInvalidateEvents();
  return useMutation({ mutationFn: createEvent, onSuccess: invalidate });
}

export function useUpdateEvent() {
  const invalidate = useInvalidateEvents();
  return useMutation({ mutationFn: updateEvent, onSuccess: invalidate });
}

export function useDeleteEvent() {
  const invalidate = useInvalidateEvents();
  return useMutation({ mutationFn: deleteEvent, onSuccess: invalidate });
}

export function useAddSeats() {
  const invalidate = useInvalidateEvents();
  return useMutation({ mutationFn: addSeats, onSuccess: invalidate });
}

export function useBookTickets() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: bookTickets,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: eventKeys.all }); // seats changed
      qc.invalidateQueries({ queryKey: ["bookings"] }); // "my bookings" list
    },
    // On INSUFFICIENT_SEATS / EVENT_ALREADY_STARTED, refresh so the UI shows the truth
    onError: () => qc.invalidateQueries({ queryKey: eventKeys.all }),
  });
}
