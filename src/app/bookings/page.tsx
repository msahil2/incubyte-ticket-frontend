import type { Metadata } from "next";
import { BookingsView } from "@/components/bookings/BookingsView";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export const metadata: Metadata = { title: "My Bookings" };

export default function BookingsPage() {
  return (
    <ProtectedRoute>
      <BookingsView />
    </ProtectedRoute>
  );
}
