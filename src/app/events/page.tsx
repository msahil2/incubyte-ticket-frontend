import type { Metadata } from "next";
import { EventsBrowser } from "@/components/events/EventsBrowser";
import { CATEGORY_KEYS } from "@/lib/constants";
import { getEvents } from "@/api/domains/events";
import type { EventCategory } from "@/types";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export const metadata: Metadata = { title: "Discover Events" };

interface EventsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const { category } = await searchParams;
  const { data: events } = await getEvents();

  const initialCategory = CATEGORY_KEYS.includes(category as EventCategory)
    ? (category as EventCategory)
    : "all";

  return (
    <ProtectedRoute>
      <EventsBrowser events={events} initialCategory={initialCategory} />
    </ProtectedRoute>
  );
}
