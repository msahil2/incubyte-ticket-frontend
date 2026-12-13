import type { Metadata } from "next";
import { EventsBrowser } from "@/components/events/EventsBrowser";
import { CATEGORY_KEYS } from "@/lib/constants";
import type { EventCategory } from "@/types/event";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export const metadata: Metadata = { title: "Discover Events" };

interface EventsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const { category } = await searchParams;

  const initialCategory = CATEGORY_KEYS.includes(category as EventCategory)
    ? (category as EventCategory)
    : "all";

  return (
    <ProtectedRoute>
      <EventsBrowser initialCategory={initialCategory} />
    </ProtectedRoute>
  );
}
