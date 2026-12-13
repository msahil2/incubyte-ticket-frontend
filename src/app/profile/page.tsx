"use client";

import { useMemo } from "react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProfileSidebar } from "@/components/profile/ProfileSidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/hooks/useAuth";
import { useMyBookings } from "@/hooks/useBooking";

export default function ProfilePage() {
  const { user } = useAuth();
  const { data: bookings = [], isPending } = useMyBookings();

  const stats = useMemo(() => {
    const confirmed = bookings.filter((booking) => booking.status === "confirmed");
    return {
      totalBookings: bookings.length,
      confirmedBookings: confirmed.length,
      ticketsBooked: confirmed.reduce((sum, booking) => sum + booking.tickets, 0),
    };
  }, [bookings]);

  return (
    <ProtectedRoute>
      {user && (
        <Container className="max-w-5xl py-10">
          <ProfileHeader user={user} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <Card id="account-info" className="scroll-mt-24 p-6">
                <h2 className="mb-6 font-display text-lg font-bold text-gray-900">
                  Account Information
                </h2>
                <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm text-gray-500">Full name</dt>
                    <dd className="mt-1 text-sm font-semibold text-gray-900">{user.name}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500">Email address</dt>
                    <dd className="mt-1 text-sm font-semibold text-gray-900">{user.email}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500">Role</dt>
                    <dd className="mt-1 text-sm font-semibold capitalize text-gray-900">{user.role}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500">User ID</dt>
                    <dd className="mt-1 break-all font-mono text-sm text-gray-900">{user._id}</dd>
                  </div>
                </dl>
              </Card>

              <Card className="p-6">
                <h2 className="mb-2 font-display text-lg font-bold text-gray-900">
                  Booking Summary
                </h2>
                <p className="text-sm text-gray-500">
                  {isPending
                    ? "Loading your booking activity…"
                    : `You have ${stats.totalBookings} booking${
                        stats.totalBookings === 1 ? "" : "s"
                      }, with ${stats.ticketsBooked} confirmed ticket${
                        stats.ticketsBooked === 1 ? "" : "s"
                      } in total.`}
                </p>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <ProfileSidebar user={user} {...stats} />
            </div>
          </div>
        </Container>
      )}
    </ProtectedRoute>
  );
}
