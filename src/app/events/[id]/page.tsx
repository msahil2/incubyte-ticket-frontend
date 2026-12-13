"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { EventBookingCard } from "@/components/events/EventBookingCard";
import { EventDetailHero } from "@/components/events/EventDetailHero";
import { AboutSection, VenueSection } from "@/components/events/EventDetailSections";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useEvent } from "@/hooks/useEvent";
import { getErrorMessage } from "@/lib/format";

// Rendered only after ProtectedRoute confirms the session, so the event fetch
// never fires an unauthenticated request.
function EventDetail({ id }: { id: string }) {
  const { data: event, isPending, isError, error, refetch } = useEvent(id);

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status">
        <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
      </div>
    );
  }

  if (isError) {
    return (
      <Container className="py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-gray-900">
          Could not load this event
        </h1>
        <p className="mt-2 text-sm text-gray-500">{getErrorMessage(error)}</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button onClick={() => refetch()}>Try again</Button>
          <Link href="/events">
            <Button variant="outline">Browse events</Button>
          </Link>
        </div>
      </Container>
    );
  }

  if (!event) {
    return (
      <Container className="py-20 text-center">
        <p className="font-display text-5xl font-bold gradient-text">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-gray-900">
          Event not found
        </h1>
        <p className="mt-2 text-gray-500">
          This event may have been removed or the link is no longer valid.
        </p>
        <Link href="/events" className="mt-6 inline-block">
          <Button>Browse events</Button>
        </Link>
      </Container>
    );
  }

  return (
    <>
      <EventDetailHero event={event} />
      <Container className="py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <AboutSection event={event} />
            <VenueSection event={event} />
          </div>
          <div className="lg:col-span-1">
            <EventBookingCard event={event} />
          </div>
        </div>
      </Container>
    </>
  );
}

export default function EventPage() {
  const params = useParams<{ id: string }>();
  const id = typeof params.id === "string" ? params.id : "";

  return (
    <ProtectedRoute>
      <EventDetail id={id} />
    </ProtectedRoute>
  );
}
