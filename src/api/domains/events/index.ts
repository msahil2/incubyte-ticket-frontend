
import { apiFetch } from "../../client";
import type {
    BookingResult,
    CreateEventPayload,
    EventItem,
    EventSearchFilters,
    Paginated,
    UpdateEventPayload,
} from "@/types/event";

type RawEvent = Omit<EventItem, "id"> & {
    _id?: string;
    id?: string;
};

type RawPaginatedEvents = Omit<Paginated<RawEvent>, "data"> & {
    data: RawEvent[];
};

type RawBooking = {
    _id?: string;
    id?: string;
    user: string;
    event: string | { _id?: string; id?: string };
    tickets: number;
    ticketPriceAtBooking: number;
    totalPrice: number;
    bookedAt: string;
    status: "confirmed" | "cancelled";
    cancelledAt?: string;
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

const normalizeBooking = (raw: RawBooking): BookingResult => {
    const eventId =
        typeof raw.event === "string"
            ? raw.event
            : raw.event?.id ?? raw.event?._id ?? "";

    return {
        id: raw.id ?? raw._id ?? "",
        user: raw.user,
        eventId,
        tickets: raw.tickets,
        ticketPriceAtBooking: raw.ticketPriceAtBooking,
        totalPrice: raw.totalPrice,
        bookedAt: raw.bookedAt,
        status: raw.status,
        cancelledAt: raw.cancelledAt,
    };
};

const qs = (params: Record<string, string | number | undefined | null>) => {
    const searchParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
            searchParams.set(key, String(value));
        }
    });

    const query = searchParams.toString();

    return query ? `?${query}` : "";
};

export const getEvents = async (
    page = 1,
    limit = 20
): Promise<Paginated<EventItem>> => {
    const response = await apiFetch<RawPaginatedEvents>(
        `/api/v1/events${qs({ page, limit })}`
    );

    return {
        ...response,
        data: (response.data ?? []).map(normalizeEvent),
    };
};

export const searchEvents = async (
    filters: EventSearchFilters
): Promise<Paginated<EventItem>> => {
    const response = await apiFetch<RawPaginatedEvents>(
        `/api/v1/events/search${qs({ ...filters })}`
    );

    return {
        ...response,
        data: (response.data ?? []).map(normalizeEvent),
    };
};

/** There is no GET /events/:id endpoint, so resolve it from the paginated event list. */
export const getEventById = async (id: string): Promise<EventItem | null> => {
    const limit = 100;
    let page = 1;

    while (true) {
        const response = await getEvents(page, limit);
        const found = response.data.find((event) => event.id === id);

        if (found) return found;
        if (response.data.length === 0 || page * limit >= response.total) {
            return null;
        }

        page += 1;
    }
};

export const createEvent = async (
    body: CreateEventPayload
): Promise<EventItem> => {
    const response = await apiFetch<{ message: string; data: RawEvent }>(
        "/api/v1/events",
        {
            method: "POST",
            body,
        }
    );

    return normalizeEvent(response.data);
};

export const updateEvent = async ({
    id,
    ...body
}: UpdateEventPayload & { id: string }): Promise<EventItem> => {
    const response = await apiFetch<{ data: RawEvent }>(
        `/api/v1/events/${id}`,
        {
            method: "PUT",
            body,
        }
    );

    return normalizeEvent(response.data);
};

export const deleteEvent = (id: string) =>
    apiFetch<null>(`/api/v1/events/${id}`, {
        method: "DELETE",
    });

export const bookTickets = async ({
    id,
    tickets,
}: {
    id: string;
    tickets: number;
}): Promise<BookingResult> => {
    const response = await apiFetch<RawBooking>(`/api/v1/events/${id}/book`, {
        method: "POST",
        body: { tickets },
    });

    return normalizeBooking(response);
};

export const addSeats = async ({
    id,
    seats,
}: {
    id: string;
    seats: number;
}): Promise<EventItem> => {
    const response = await apiFetch<RawEvent>(`/api/v1/events/${id}/add-seats`, {
        method: "POST",
        body: { seats },
    });

    return normalizeEvent(response);
};
