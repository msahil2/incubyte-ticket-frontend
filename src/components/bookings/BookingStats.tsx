import { CheckCircle2, DollarSign, Ticket, Tickets } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { formatCurrency } from "@/lib/utils";
import type { BookingView } from "@/lib/bookingAdapter";

export function BookingStats({ bookings }: { bookings: BookingView[] }) {
  const confirmed = bookings.filter((b) => b.status === "confirmed");
  const totalTickets = confirmed.reduce((sum, b) => sum + b.tickets, 0);
  const totalSpent = confirmed.reduce((sum, b) => sum + b.totalPrice, 0);

  const stats = [
    {
      label: "Total Bookings",
      value: String(bookings.length),
      icon: Ticket,
      tone: "bg-brand-100 text-brand-600",
    },
    {
      label: "Confirmed",
      value: String(confirmed.length),
      icon: CheckCircle2,
      tone: "bg-green-100 text-green-600",
    },
    {
      label: "Tickets Booked",
      value: String(totalTickets),
      icon: Tickets,
      tone: "bg-purple-100 text-purple-600",
    },
    {
      label: "Total Spent",
      value: formatCurrency(totalSpent, 0),
      icon: DollarSign,
      tone: "bg-amber-100 text-amber-600",
    },
  ];

  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, tone }) => (
        <Card key={label} className="p-5">
          <div className="flex items-center gap-3">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${tone}`}>
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500">{label}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
