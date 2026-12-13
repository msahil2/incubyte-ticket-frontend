"use client";

import type { FormEvent } from "react";
import { toast } from "sonner";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";
import { useAddSeats } from "@/hooks/useEvent";
import { getErrorMessage } from "@/lib/format";
import type { EventItem } from "@/types/event";

interface AddSeatsModalProps {
  event: EventItem | null;
  onClose: () => void;
}

export function AddSeatsModal({ event, onClose }: AddSeatsModalProps) {
  const addSeats = useAddSeats();

  if (!event) return null;

  const handleSubmit = async (formEvent: FormEvent<HTMLFormElement>) => {
    formEvent.preventDefault();

    const seats = Number(new FormData(formEvent.currentTarget).get("seats"));

    if (!Number.isInteger(seats) || seats < 1) {
      toast.error("Seats must be a whole number of at least 1");
      return;
    }

    try {
      await addSeats.mutateAsync({ id: event.id, seats });
      toast.success("Seats added", {
        description: `${seats} seat${seats === 1 ? "" : "s"} added to ${event.name}.`,
      });
      onClose();
    } catch (error) {
      toast.error("Could not add seats", { description: getErrorMessage(error) });
    }
  };

  return (
    <Modal open onClose={onClose} maxWidth="max-w-md" labelledBy="add-seats-title" className="p-6 sm:p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <h3 id="add-seats-title" className="font-display text-xl font-bold text-gray-900">
            Add Seats
          </h3>
          <p className="mt-1 text-sm text-gray-500">{event.name}</p>
          <p className="mt-1 text-xs text-gray-400">
            Current availability: {event.seatsAvailable} of {event.totalSeats}
          </p>
        </div>

        <Input
          label="Additional Seats *"
          type="number"
          name="seats"
          required
          min={1}
          step={1}
          defaultValue={1}
        />

        <div className="flex gap-3">
          <Button variant="outline" className="flex-1" onClick={onClose} disabled={addSeats.isPending}>
            Cancel
          </Button>
          <Button type="submit" variant="gradient" className="flex-1" disabled={addSeats.isPending}>
            {addSeats.isPending ? "Adding…" : "Add Seats"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
