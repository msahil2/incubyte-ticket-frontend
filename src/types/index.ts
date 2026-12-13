export type EventCategory = "concert" | "conference" | "sports" | "theatre";

export type CoverVariant = 1 | 2 | 3 | 4 | 5 | 6;

export interface Artist {
  name: string;
  genre: string;
  /** Tailwind gradient classes for the avatar, e.g. "from-purple-400 to-pink-400" */
  gradient: string;
}

export interface Event {
  id: string;
  code: string;
  title: string;
  category: EventCategory;
  cover: CoverVariant;
  /** Naive UTC timestamp. Rendered with timeZone "UTC" so server and client always match. */
  startsAt: string;
  endsAt?: string;
  venue: string;
  city: string;
  address?: string;
  price: number;
  totalSeats: number;
  seatsLeft: number;
  popularity: number;
  presenter?: string;
  description?: string[];
  lineup?: Artist[];
  attending?: string;
}

export type BookingStatus = "confirmed" | "cancelled";

export interface Booking {
  id: string;
  reference: string;
  eventId: string;
  status: BookingStatus;
  quantity: number;
  unitPrice: number;
  bookedAt: string;
  cancelledAt?: string;
}

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  memberSince: string;
  accountType: string;
  eventsAttended: number;
  favoriteCategories: EventCategory[];
}

export interface BookingWithEvent extends Booking {
  event: Event;
}
