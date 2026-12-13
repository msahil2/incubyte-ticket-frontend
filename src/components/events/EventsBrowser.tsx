"use client";

import { useEffect, useMemo, useState } from "react";
import { LayoutGrid, List, Loader2, SearchX, WifiOff } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EventCard } from "./EventCard";
import { EventFilters } from "./EventFilters";
import { EventsHero } from "./EventsHero";
import { Pagination } from "./Pagination";
import { useEvents, useSearchEvents } from "@/hooks/useEvent";
import { filterAndSortEvents } from "@/lib/events";
import { getErrorMessage } from "@/lib/format";
import type { PriceValue, SortValue } from "@/lib/constants";
import type { EventCategory } from "@/types/event";

const PAGE_SIZE = 6;
const SEARCH_DEBOUNCE_MS = 300;

interface EventsBrowserProps {
  initialCategory?: EventCategory | "all";
}

export function EventsBrowser({ initialCategory = "all" }: EventsBrowserProps) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [category, setCategory] = useState<EventCategory | "all">(initialCategory);
  const [sort, setSort] = useState<SortValue>("date-asc");
  const [price, setPrice] = useState<PriceValue>("any");
  const [page, setPage] = useState(1);

  // Only hit the search endpoint once the user pauses typing.
  useEffect(() => {
    const timer = window.setTimeout(
      () => setDebouncedQuery(query.trim()),
      SEARCH_DEBOUNCE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [query]);

  const serverFilters = useMemo(
    () => ({
      search: debouncedQuery || undefined,
      category: category === "all" ? undefined : category,
      page: 1,
      limit: 100,
    }),
    [debouncedQuery, category],
  );

  const hasServerFilters = !!serverFilters.search || !!serverFilters.category;

  // Text + category filtering happens on the API; price and sort stay client-side.
  const listQuery = useEvents(1, 100, !hasServerFilters);
  const searchQuery = useSearchEvents(serverFilters, hasServerFilters);
  const { data, isPending, isError, error, refetch, isFetching } = hasServerFilters
    ? searchQuery
    : listQuery;

  const events = useMemo(() => data?.data ?? [], [data]);

  const filtered = useMemo(
    () => filterAndSortEvents(events, { query: "", category: "all", sort, price }),
    [events, sort, price],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  // Any filter change returns to the first page
  const withReset =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

  return (
    <>
      <EventsHero query={query} onQueryChange={withReset(setQuery)} eventCount={data?.total} />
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
              {isPending
                ? "Loading events…"
                : `Showing ${visible.length} of ${filtered.length} event${
                    filtered.length === 1 ? "" : "s"
                  }`}
            </p>
          </div>
          <div className="flex items-center gap-2" aria-hidden="true">
            {isFetching && !isPending && <Loader2 className="h-4 w-4 animate-spin text-brand-500" />}
            <span className="rounded-lg bg-brand-50 p-2 text-brand-600">
              <LayoutGrid className="h-5 w-5" />
            </span>
            <span className="rounded-lg p-2 text-gray-400">
              <List className="h-5 w-5" />
            </span>
          </div>
        </div>

        {isPending ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: PAGE_SIZE }).map((_, index) => (
              <div
                key={index}
                className="h-80 animate-pulse rounded-2xl border border-gray-100 bg-white"
              />
            ))}
          </div>
        ) : isError ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-100 bg-red-50 py-16 text-center"
          >
            <WifiOff className="mx-auto mb-3 h-8 w-8 text-red-400" />
            <p className="font-semibold text-red-800">Could not load events</p>
            <p className="mt-1 text-sm text-red-700">{getErrorMessage(error)}</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Try again
            </button>
          </div>
        ) : visible.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-20 text-center">
            <SearchX className="mx-auto mb-3 h-10 w-10 text-gray-300" />
            <p className="font-semibold text-gray-900">
              {hasServerFilters ? "No events found" : "No events available yet"}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              {hasServerFilters
                ? "Try changing your search or filters."
                : "Check back later or contact an administrator."}
            </p>
          </div>
        )}

        <Pagination
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </Container>
    </>
  );
}
