"use client";

import type { FormEvent } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Field";
import { useCreateEvent } from "@/hooks/useEvent";
import { CATEGORIES, CATEGORY_KEYS } from "@/lib/constants";
import { fromLocalInput, getErrorMessage } from "@/lib/format";
import type { CreateEventPayload, EventCategory } from "@/types/event";

interface AddEventModalProps {
  onClose: () => void;
}

export function AddEventModal({ onClose }: AddEventModalProps) {
  const createEvent = useCreateEvent();

  const handleSubmit = async (formEvent: FormEvent<HTMLFormElement>) => {
    formEvent.preventDefault();

    const form = new FormData(formEvent.currentTarget);
    const dateTime = String(form.get("dateTime") ?? "");
    const ticketPrice = Number(form.get("ticketPrice"));
    const seatsAvailable = Number(form.get("seatsAvailable"));
    const totalSeats = Number(form.get("totalSeats"));

    const code = String(form.get("code") ?? "").trim().toUpperCase();
    const name = String(form.get("name") ?? "").trim();
    const venue = String(form.get("venue") ?? "").trim();

    if (!code || !name || !venue) {
      toast.error("Event code, name and venue are required");
      return;
    }

    if (!dateTime) {
      toast.error("Please choose a date and time");
      return;
    }

    if (!Number.isFinite(ticketPrice) || ticketPrice < 0) {
      toast.error("Ticket price must be 0 or more");
      return;
    }

    if (!Number.isInteger(seatsAvailable) || seatsAvailable < 0) {
      toast.error("Available seats must be a whole number of 0 or more");
      return;
    }

    if (!Number.isInteger(totalSeats) || totalSeats < 0) {
      toast.error("Total seats must be a whole number of 0 or more");
      return;
    }

    if (seatsAvailable > totalSeats) {
      toast.error("Available seats cannot be greater than total seats");
      return;
    }

    const payload: CreateEventPayload = {
      code,
      name,
      venue,
      category: String(form.get("category")) as EventCategory,
      dateTime: fromLocalInput(dateTime),
      ticketPrice,
      seatsAvailable,
      totalSeats,
    };

    try {
      await createEvent.mutateAsync(payload);
      toast.success("Event created", { description: name });
      onClose();
    } catch (error) {
      toast.error("Could not create event", {
        description: getErrorMessage(error),
      });
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      maxWidth="max-w-2xl"
      showCloseButton={false}
      labelledBy="add-event-title"
      className="max-h-[90vh] overflow-y-auto"
    >
      <form onSubmit={handleSubmit}>
        <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-3xl border-b border-gray-100 bg-white p-6">
          <h3 id="add-event-title" className="font-display text-xl font-bold text-gray-900">
            Add Event
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-all hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Event Code *"
              name="code"
              required
              placeholder="EVT-001"
              autoComplete="off"
            />
            <Select
              label="Category *"
              name="category"
              required
              defaultValue="concert"
              className="py-2.5 text-gray-900"
            >
              {CATEGORY_KEYS.map((key) => (
                <option key={key} value={key}>
                  {CATEGORIES[key].label}
                </option>
              ))}
            </Select>
          </div>
          <Input label="Event Name *" name="name" required placeholder="Summer Music Festival" />
          <Input label="Venue *" name="venue" required placeholder="City Arena, Mumbai" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input label="Date & Time *" type="datetime-local" name="dateTime" required />
            <Input
              label="Ticket Price ($) *"
              type="number"
              name="ticketPrice"
              required
              min={0}
              step="0.01"
              defaultValue={0}
            />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Seats Available *"
              type="number"
              name="seatsAvailable"
              required
              min={0}
              step={1}
              defaultValue={100}
            />
            <Input
              label="Total Seats *"
              type="number"
              name="totalSeats"
              required
              min={0}
              step={1}
              defaultValue={100}
            />
          </div>
        </div>

        <div className="sticky bottom-0 flex items-center justify-end gap-3 rounded-b-3xl border-t border-gray-100 bg-white p-6">
          <Button variant="outline" onClick={onClose} disabled={createEvent.isPending}>
            Cancel
          </Button>
          <Button type="submit" variant="gradient" disabled={createEvent.isPending}>
            {createEvent.isPending ? "Creating…" : "Create Event"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
