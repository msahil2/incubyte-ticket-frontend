"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Field";
import { EventCover } from "@/components/events/EventCover";
import { CATEGORIES, CATEGORY_KEYS } from "@/lib/constants";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import type { EventCategory, EventItem } from "@/types/event";

const headers = ["Event", "Code", "Date", "Price", "Tickets", "Status", "Actions"];

interface EventsTableProps {
  events: EventItem[];
  onEdit: (event: EventItem) => void;
  onAddSeats: (event: EventItem) => void;
  onDelete: (event: EventItem) => void;
}

export function EventsTable({ events, onEdit, onAddSeats, onDelete }: EventsTableProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<EventCategory | "all">("all");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter(
      (event) =>
        (category === "all" || event.category === category) &&
        (!q ||
          event.name.toLowerCase().includes(q) ||
          event.code.toLowerCase().includes(q) ||
          event.venue.toLowerCase().includes(q)),
    );
  }, [events, query, category]);

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-gray-100 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-bold text-gray-900">Manage Events</h2>
          <p className="text-sm text-gray-500">
            {events.length} event{events.length === 1 ? "" : "s"} loaded
          </p>
        </div>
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
              {headers.map((header) => (
                <th key={header} scope="col" className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map((event) => (
              <EventRow
                key={event.id}
                event={event}
                onEdit={onEdit}
                onAddSeats={onAddSeats}
                onDelete={onDelete}
              />
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={headers.length} className="px-6 py-12 text-center text-sm text-gray-500">
                  {events.length === 0 ? "No events in the database yet." : "No events match your search."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function EventRow({
  event,
  onEdit,
  onAddSeats,
  onDelete,
}: {
  event: EventItem;
  onEdit: (event: EventItem) => void;
  onAddSeats: (event: EventItem) => void;
  onDelete: (event: EventItem) => void;
}) {
  const category = CATEGORIES[event.category];
  const soldOut = event.seatsAvailable <= 0;
  const soldPercent =
    event.totalSeats > 0
      ? Math.round(((event.totalSeats - event.seatsAvailable) / event.totalSeats) * 100)
      : 0;

  return (
    <tr className="transition-all hover:bg-gray-50">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <EventCover event={event} className="h-10 w-10 flex-shrink-0 rounded-xl" iconClassName="h-5 w-5 text-white/70" />
          <div>
            <p className="text-sm font-semibold text-gray-900">{event.name}</p>
            <p className="text-xs text-gray-500">
              {category.label} • {event.venue}
            </p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className="rounded bg-gray-100 px-2 py-0.5 font-mono text-sm text-gray-600">{event.code}</span>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">{formatDate(event.dateTime)}</td>
      <td className="px-6 py-4 text-sm font-semibold text-gray-900">{formatCurrency(event.ticketPrice, 0)}</td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-gray-200">
            <div
              className={cn("h-full rounded-full", soldOut ? "bg-red-500" : "bg-green-500")}
              style={{ width: `${soldPercent}%` }}
            />
          </div>
          <span className={cn("text-sm", soldOut ? "font-medium text-red-600" : "text-gray-600")}>
            {event.seatsAvailable}/{event.totalSeats}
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
          <IconButton label="Edit" hover="hover:bg-brand-50 hover:text-brand-600" icon={Pencil} onClick={() => onEdit(event)} />
          <IconButton label="Add Seats" hover="hover:bg-amber-50 hover:text-amber-600" icon={Plus} onClick={() => onAddSeats(event)} />
          <IconButton label="Delete" hover="hover:bg-red-50 hover:text-red-600" icon={Trash2} onClick={() => onDelete(event)} />
        </div>
      </td>
    </tr>
  );
}

function IconButton({
  label,
  hover,
  icon: Icon,
  onClick,
}: {
  label: string;
  hover: string;
  icon: typeof Pencil;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={cn("rounded-lg p-1.5 text-gray-400 transition-all", hover)}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}
