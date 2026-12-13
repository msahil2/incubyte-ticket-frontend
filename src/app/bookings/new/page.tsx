"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CreateBookingForm } from "@/components/bookings/CreateBookingForm";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function NewBookingPage() {
  return (
    <ProtectedRoute>
      <Container className="max-w-5xl py-10">
        <Link
          href="/events"
          className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to events
        </Link>
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-gray-900">Create a Booking</h1>
          <p className="mt-1 text-gray-500">
            Pick an event, check the live ticket count and reserve your seats.
          </p>
        </div>
        <CreateBookingForm />
      </Container>
    </ProtectedRoute>
  );
}
