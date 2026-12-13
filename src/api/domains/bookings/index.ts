import { apiFetch } from "../../client";
import type { EventItem } from "@/types/event";
import type {
  CancelBookingResult,
  MyBooking,
  MyBookingsResponse,
} from "@/types/booking";

type RawEvent = Omit<EventItem, "id"> & {
  _id?: string;
  id?: string;
};

type RawBooking = {
  _id?: string;
  id?: string;
  user: string;
  event: RawEvent | string | null;
  tickets: number;
  ticketPriceAtBooking: number;
  totalPrice: number;
  bookedAt: string;
  status: "confirmed" | "cancelled";
  cancelledAt?: string;
};

type RawMyBookingsResponse = {
  success: boolean;
  data: RawBooking[];
};

const normalizeEvent = (raw: RawEvent): EventItem => ({
  id: raw.id ?? raw._id ?? "",
  code: raw.code,
  name: raw.name,
  venue: raw.venue,
  category: raw.category,
  dateTime: raw.dateTime,
  ticketPrice: raw.ticketPrice,
  seatsAvailable: raw.seatsAvailable,
  totalSeats: raw.totalSeats,
  createdAt: raw.createdAt,
  updatedAt: raw.updatedAt,
});

const normalizeBooking = (raw: RawBooking): MyBooking => {
  const event =
    raw.event && typeof raw.event === "object" ? normalizeEvent(raw.event) : null;

  return {
    id: raw.id ?? raw._id ?? "",
    event,
    tickets: raw.tickets,
    ticketPriceAtBooking: raw.ticketPriceAtBooking,
    totalPrice: raw.totalPrice,
    bookedAt: raw.bookedAt,
    status: raw.status,
    cancelledAt: raw.cancelledAt,
    canCancel:
      raw.status === "confirmed" &&
      !!event &&
      new Date(event.dateTime).getTime() > Date.now(),
  };
};

// GET /api/v1/bookings/me
export const getMyBookings = async (): Promise<MyBookingsResponse> => {
  const response = await apiFetch<RawMyBookingsResponse>("/api/v1/bookings/me");

  return {
    success: response.success,
    data: (response.data ?? []).map(normalizeBooking),
  };
};

// POST /api/v1/bookings/:id/cancel (booking owner only)
export const cancelBooking = async (
  id: string
): Promise<CancelBookingResult> => {
  const response = await apiFetch<{
    success: boolean;
    message: string;
    data: RawBooking;
  }>(`/api/v1/bookings/${id}/cancel`, { method: "POST" });

  return {
    ...response,
    data: {
      id: response.data.id ?? response.data._id ?? "",
      user: response.data.user,
      eventId:
        typeof response.data.event === "string"
          ? response.data.event
          : response.data.event?.id ?? response.data.event?._id ?? "",
      tickets: response.data.tickets,
      ticketPriceAtBooking: response.data.ticketPriceAtBooking,
      totalPrice: response.data.totalPrice,
      bookedAt: response.data.bookedAt,
      status: response.data.status,
      cancelledAt: response.data.cancelledAt,
    },
  };
};
