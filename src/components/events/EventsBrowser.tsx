"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, List, SearchX } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EventCard } from "./EventCard";
import { EventFilters } from "./EventFilters";
import { EventsHero } from "./EventsHero";
import { Pagination } from "./Pagination";
import { filterAndSortEvents } from "@/lib/events";
import type { PriceValue, SortValue } from "@/lib/constants";
import type { EventCategory } from "@/types";
import type { EventItem } from "@/types/event";

const PAGE_SIZE = 6;

interface EventsBrowserProps {
  events: EventItem[];
  initialCategory?: EventCategory | "all";
}

export function EventsBrowser({ events, initialCategory = "all" }: EventsBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<EventCategory | "all">(initialCategory);
  const [sort, setSort] = useState<SortValue>("date-asc");
  const [price, setPrice] = useState<PriceValue>("any");
  const [page, setPage] = useState(1);

  // Filter + sort the full list whenever the inputs change
  const filtered = useMemo(
    () => filterAndSortEvents(events, { query, category, sort, price }),
    [events, query, category, sort, price],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  // Any filter change returns to the first page
  const withReset =
    <T,>(setter: (v: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

  return (
    <>
      <EventsHero query={query} onQueryChange={withReset(setQuery)} />
      <EventFilters
        category={category}
        sort={sort}
        price={price}
        onCategoryChange={withReset(setCategory)}
        onSortChange={withReset(setSort)}
        onPriceChange={withReset(setPrice)}
      />

      <Container className="py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-gray-900">Upcoming Events</h2>
            <p className="mt-1 text-sm text-gray-500">
              Showing {visible.length} of {filtered.length} events
            </p>
          </div>
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="rounded-lg bg-brand-50 p-2 text-brand-600">
              <LayoutGrid className="h-5 w-5" />
            </span>
            <span className="rounded-lg p-2 text-gray-400">
              <List className="h-5 w-5" />
            </span>
          </div>
        </div>

        {visible.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-20 text-center">
            <SearchX className="mx-auto mb-3 h-10 w-10 text-gray-300" />
            <p className="font-semibold text-gray-900">No events found</p>
            <p className="mt-1 text-sm text-gray-500">Try changing your search or filters.</p>
          </div>
        )}

        <Pagination page={currentPage} totalPages={totalPages} onPageChange={setPage} />
      </Container>
    </>
  );
}