"use client";

import type { FormEvent } from "react";
import { X } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Field";
import { useToast } from "@/context/ToastProvider";
import { CATEGORIES, CATEGORY_KEYS } from "@/lib/constants";

interface AddEventModalProps {
  open: boolean;
  onClose: () => void;
}

export function AddEventModal({ open, onClose }: AddEventModalProps) {
  const { showToast } = useToast();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: const data = Object.fromEntries(new FormData(e.currentTarget)) -> POST to your API
    onClose();
    showToast("Event created", "The new event has been added.");
  };

  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-2xl" showCloseButton={false} labelledBy="add-event-title" className="max-h-[90vh] overflow-y-auto">
      <form onSubmit={handleSubmit}>
        <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-3xl border-b border-gray-100 bg-white p-6">
          <h3 id="add-event-title" className="font-display text-xl font-bold text-gray-900">Add New Event</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-all hover:bg-gray-100 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input label="Event Code *" name="code" required placeholder="e.g., EVT-025" />
            <Select label="Category *" name="category" required defaultValue="" className="py-2.5 text-gray-900">
              <option value="" disabled>Select category</option>
              {CATEGORY_KEYS.map((key) => (
                <option key={key} value={key}>{CATEGORIES[key].label}</option>
              ))}
            </Select>
          </div>
          <Input label="Event Name *" name="title" required placeholder="Enter event name" />
          <Input label="Venue *" name="venue" required placeholder="Enter venue name and address" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input label="Date & Time *" type="datetime-local" name="startsAt" required />
            <Input label="Ticket Price ($) *" type="number" name="price" required min={0} step="0.01" placeholder="0.00" />
          </div>
          <Input label="Seats Available *" type="number" name="seats" required min={1} placeholder="Number of seats" />
          <Textarea label="Description" name="description" rows={3} placeholder="Describe the event..." />
        </div>

        <div className="sticky bottom-0 flex items-center justify-end gap-3 rounded-b-3xl border-t border-gray-100 bg-white p-6">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="gradient">Create Event</Button>
        </div>
      </form>
    </Modal>
  );
}
