"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Field";
import { EventCover } from "@/components/events/EventCover";
import { CATEGORIES, CATEGORY_KEYS } from "@/lib/constants";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import type { Event, EventCategory } from "@/types";

const headers = ["Event", "Code", "Date", "Price", "Seats", "Status", "Actions"];

export function EventsTable({ events }: { events: Event[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<EventCategory | "all">("all");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter(
      (e) =>
        (category === "all" || e.category === category) &&
        (!q || e.title.toLowerCase().includes(q) || e.code.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q)),
    );
  }, [events, query, category]);

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-gray-100 p-6 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-lg font-bold text-gray-900">Manage Events</h2>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search events"
              placeholder="Search events..."
              className="w-48 rounded-xl border border-gray-200 py-2 pl-9 pr-4 text-sm focus:border-brand-500"
            />
          </div>
          <Select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value as EventCategory | "all")}
            className="px-3"
          >
            <option value="all">All Categories</option>
            {CATEGORY_KEYS.map((key) => (
              <option key={key} value={key}>{CATEGORIES[key].label}</option>
            ))}
          </Select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 text-left">
              {headers.map((h) => (
                <th key={h} scope="col" className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={headers.length} className="px-6 py-12 text-center text-sm text-gray-500">
                  No events match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function EventRow({ event }: { event: Event }) {
  const category = CATEGORIES[event.category];
  const soldOut = event.seatsLeft <= 0;
  const soldPercent = Math.round(((event.totalSeats - event.seatsLeft) / event.totalSeats) * 100);

  return (
    <tr className="transition-all hover:bg-gray-50">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <EventCover event={event} className="h-10 w-10 flex-shrink-0 rounded-xl" iconClassName="h-5 w-5 text-white/70" />
          <div>
            <p className="text-sm font-semibold text-gray-900">{event.title}</p>
            <p className="text-xs text-gray-500">
              {category.label} • {event.venue}
            </p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className="rounded bg-gray-100 px-2 py-0.5 font-mono text-sm text-gray-600">{event.code}</span>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">{formatDate(event.startsAt)}</td>
      <td className="px-6 py-4 text-sm font-semibold text-gray-900">{formatCurrency(event.price, 0)}</td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-gray-200">
            <div
              className={cn("h-full rounded-full", soldOut ? "bg-red-500" : "bg-green-500")}
              style={{ width: `${soldPercent}%` }}
            />
          </div>
          <span className={cn("text-sm", soldOut ? "font-medium text-red-600" : "text-gray-600")}>
            {event.seatsLeft}/{event.totalSeats}
          </span>
        </div>
      </td>
      <td className="px-6 py-4">
        <Badge className={soldOut ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}>
          {soldOut ? "Sold Out" : "Active"}
        </Badge>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-1">
          <IconButton label="Edit" hover="hover:bg-brand-50 hover:text-brand-600" icon={Pencil} />
          <IconButton label="Add Seats" hover="hover:bg-amber-50 hover:text-amber-600" icon={Plus} />
          <IconButton label="Delete" hover="hover:bg-red-50 hover:text-red-600" icon={Trash2} />
        </div>
      </td>
    </tr>
  );
}

function IconButton({ label, hover, icon: Icon }: { label: string; hover: string; icon: typeof Pencil }) {
  return (
    <button type="button" title={label} aria-label={label} className={cn("rounded-lg p-1.5 text-gray-400 transition-all", hover)}>
      <Icon className="h-4 w-4" />
    </button>
  );
}
