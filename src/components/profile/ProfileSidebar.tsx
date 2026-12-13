"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useLogout } from "@/hooks/useAuth";
import type { AuthUser } from "@/types/auth";

interface ProfileSidebarProps {
  user: AuthUser;
  totalBookings: number;
  confirmedBookings: number;
  ticketsBooked: number;
}

export function ProfileSidebar({
  user,
  totalBookings,
  confirmedBookings,
  ticketsBooked,
}: ProfileSidebarProps) {
  const router = useRouter();
  const logout = useLogout();

  const rows = [
    { label: "Total Bookings", value: String(totalBookings) },
    { label: "Confirmed", value: String(confirmedBookings) },
    { label: "Tickets Booked", value: String(ticketsBooked) },
  ];

  const handleLogout = () => {
    logout();
    router.replace("/auth");
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="mb-4 font-display text-lg font-bold text-gray-900">Account Stats</h3>
        <dl className="space-y-4">
          {rows.map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between">
              <dt className="text-sm text-gray-600">{label}</dt>
              <dd className="text-sm font-semibold text-gray-900">{value}</dd>
            </div>
          ))}
          <div className="flex items-center justify-between">
            <dt className="text-sm text-gray-600">Account Type</dt>
            <dd>
              <Badge className="bg-brand-100 text-brand-700">{user.role}</Badge>
            </dd>
          </div>
        </dl>
      </Card>

      <Card className="p-6">
        <h3 className="mb-2 font-display text-lg font-bold text-gray-900">Session</h3>
        <p className="mb-4 text-sm text-gray-500">
          Your access token is stored in this browser. Signing out clears it.
        </p>
        <Button variant="outline" fullWidth onClick={handleLogout}>
          <LogOut className="h-4 w-4" /> Sign Out
        </Button>
      </Card>
    </div>
  );
}
