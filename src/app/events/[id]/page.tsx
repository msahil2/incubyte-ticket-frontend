import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { EventBookingCard } from "@/components/events/EventBookingCard";
import { EventDetailHero } from "@/components/events/EventDetailHero";
import { AboutSection, LineupSection, VenueSection } from "@/components/events/EventDetailSections";
import { getEventById, getEvents } from "@/lib/data";

interface EventPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { id } = await params;
  const event = await getEventById(id);
  return { title: event?.title ?? "Event not found" };
}

export default async function EventPage({ params }: EventPageProps) {
  const { id } = await params;
  const event = await getEventById(id);
  if (!event) notFound();

  return (
    <>
      <EventDetailHero event={event} />
      <Container className="py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <AboutSection event={event} />
            {event.lineup && <LineupSection lineup={event.lineup} />}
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
