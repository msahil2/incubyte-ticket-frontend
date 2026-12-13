"use client";

import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface EventsHeroProps {
  query: string;
  onQueryChange: (value: string) => void;
  eventCount?: number;
}

export function EventsHero({ query, onQueryChange, eventCount }: EventsHeroProps) {
  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="absolute inset-0 opacity-20" aria-hidden="true">
        <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-purple-500 blur-3xl" />
        <div className="absolute bottom-10 right-20 h-96 w-96 rounded-full bg-brand-500 blur-3xl" />
        <div className="absolute right-40 top-40 h-48 w-48 rounded-full bg-pink-500 blur-3xl" />
      </div>

      <Container className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white/80">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            {typeof eventCount === "number"
              ? `${eventCount} event${eventCount === 1 ? "" : "s"} available`
              : "Live event availability"}
          </div>
          <h1 className="mb-6 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Discover <span className="gradient-text">Unforgettable</span> Events
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-300">
            From concerts to conferences, sports to theatre — find and book tickets for the best events in your city.
          </p>

          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto flex max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl shadow-black/20"
          >
            <div className="flex flex-1 items-center px-5">
              <Search className="mr-3 h-5 w-5 flex-shrink-0 text-gray-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                aria-label="Search events"
                placeholder="Search events by name, venue, or category..."
                className="w-full border-none py-4 text-sm text-gray-700 placeholder-gray-400 focus:ring-0"
              />
            </div>
            <Button type="submit" variant="gradient" size="lg" className="rounded-none px-8 shadow-none">
              Search
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}
