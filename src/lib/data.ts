import type { Booking, Event, User } from "@/types";

/**
 * Mock data. Replace these helpers with real API / database calls;
 * the components only depend on the function signatures.
 */

export const events: Event[] = [
  {
    id: "summer-music-festival-2026",
    code: "EVT-001",
    title: "Summer Music Festival 2026",
    category: "concert",
    cover: 1,
    startsAt: "2026-12-20T20:00:00Z",
    endsAt: "2026-12-20T23:30:00Z",
    venue: "Madison Square Garden",
    city: "NYC",
    address: "4 Pennsylvania Plaza, New York, NY 10001",
    price: 75,
    totalSeats: 500,
    seatsLeft: 120,
    popularity: 95,
    presenter: "Live Nation Entertainment",
    attending: "1.2k+",
    description: [
      "Get ready for the most electrifying music experience of the year! The Summer Music Festival 2026 brings together world-class artists across multiple genres for an unforgettable night of live performances.",
      "Featuring headliners from pop, rock, electronic, and indie scenes, this festival promises non-stop entertainment, stunning visuals, and an atmosphere you won't find anywhere else. Food trucks, merchandise stands, and VIP lounges are available throughout the venue.",
    ],
    lineup: [
      { name: "Artist One", genre: "Pop", gradient: "from-purple-400 to-pink-400" },
      { name: "Artist Two", genre: "Rock", gradient: "from-blue-400 to-cyan-400" },
      { name: "Artist Three", genre: "Electronic", gradient: "from-orange-400 to-red-400" },
      { name: "Artist Four", genre: "Indie", gradient: "from-green-400 to-teal-400" },
    ],
  },
  {
    id: "tech-innovation-summit",
    code: "EVT-002",
    title: "Tech Innovation Summit",
    category: "conference",
    cover: 2,
    startsAt: "2027-01-15T09:00:00Z",
    venue: "Moscone Center",
    city: "San Francisco",
    price: 199,
    totalSeats: 1000,
    seatsLeft: 340,
    popularity: 80,
  },
  {
    id: "championship-finals-2026",
    code: "EVT-003",
    title: "Championship Finals 2026",
    category: "sports",
    cover: 3,
    startsAt: "2026-12-25T15:00:00Z",
    venue: "Wembley Stadium",
    city: "London",
    price: 120,
    totalSeats: 800,
    seatsLeft: 12,
    popularity: 99,
  },
  {
    id: "phantom-of-the-opera",
    code: "EVT-004",
    title: "The Phantom of the Opera",
    category: "theatre",
    cover: 4,
    startsAt: "2027-01-05T19:30:00Z",
    venue: "Her Majesty's Theatre",
    city: "London",
    price: 85,
    totalSeats: 200,
    seatsLeft: 0,
    popularity: 90,
  },
  {
    id: "valentines-jazz-night",
    code: "EVT-005",
    title: "Valentine's Jazz Night",
    category: "concert",
    cover: 5,
    startsAt: "2027-02-14T21:00:00Z",
    venue: "Blue Note Jazz Club",
    city: "NYC",
    price: 55,
    totalSeats: 150,
    seatsLeft: 80,
    popularity: 60,
  },
  {
    id: "ai-future-of-work",
    code: "EVT-006",
    title: "AI & Future of Work",
    category: "conference",
    cover: 6,
    startsAt: "2027-03-10T10:00:00Z",
    venue: "ExCeL London",
    city: "UK",
    price: 149,
    totalSeats: 600,
    seatsLeft: 200,
    popularity: 70,
  },
];

export const bookings: Booking[] = [
  {
    id: "1",
    reference: "BK-2026-001",
    eventId: "summer-music-festival-2026",
    status: "confirmed",
    quantity: 2,
    unitPrice: 75,
    bookedAt: "2026-12-10T00:00:00Z",
  },
  {
    id: "2",
    reference: "BK-2026-002",
    eventId: "tech-innovation-summit",
    status: "confirmed",
    quantity: 2,
    unitPrice: 199,
    bookedAt: "2026-12-08T00:00:00Z",
  },
  {
    id: "3",
    reference: "BK-2026-003",
    eventId: "championship-finals-2026",
    status: "cancelled",
    quantity: 2,
    unitPrice: 120,
    bookedAt: "2026-12-07T00:00:00Z",
    cancelledAt: "2026-12-09T00:00:00Z",
  },
  {
    id: "4",
    reference: "BK-2026-004",
    eventId: "valentines-jazz-night",
    status: "confirmed",
    quantity: 2,
    unitPrice: 55,
    bookedAt: "2026-12-05T00:00:00Z",
  },
];

export const currentUser: User = {
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  phone: "+1 (555) 123-4567",
  bio: "",
  memberSince: "Nov 2025",
  accountType: "Premium",
  eventsAttended: 3,
  favoriteCategories: ["concert", "conference", "sports", "theatre"],
};

export const adminStats = [
  { key: "events", label: "Total Events", value: "24", change: "+12%", icon: "calendar", tone: "brand" },
  { key: "bookings", label: "Total Bookings", value: "156", change: "+8%", icon: "ticket", tone: "green" },
  { key: "revenue", label: "Revenue", value: "$18.4K", change: "+23%", icon: "dollar", tone: "amber" },
  { key: "users", label: "Active Users", value: "89", change: "+5%", icon: "users", tone: "purple" },
] as const;

// ---- Data access helpers (swap for fetch / ORM calls later) ----

export async function getEvents(): Promise<Event[]> {
  return events;
}

export async function getEventById(id: string): Promise<Event | undefined> {
  return events.find((e) => e.id === id);
}

export async function getBookings(): Promise<Booking[]> {
  return bookings;
}

export async function getCurrentUser(): Promise<User> {
  return currentUser;
}
