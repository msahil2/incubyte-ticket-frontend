import { apiFetch } from "../../client";
import type { CancelBookingResult, MyBookingsResponse } from "@/types/booking";

// GET /api/bookings/me
export const getMyBookings = () => apiFetch<MyBookingsResponse>("/api/v1/bookings/me");

// POST /api/bookings/:id/cancel (booking owner only)
export const cancelBooking = (id: string) =>
  apiFetch<CancelBookingResult>(`/api/v1/bookings/${id}/cancel`, { method: "POST" });