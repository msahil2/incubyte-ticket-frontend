import { Calendar, DollarSign, Ticket, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { adminStats } from "@/lib/data";

const ICONS = { calendar: Calendar, ticket: Ticket, dollar: DollarSign, users: Users } as const;
const TONES = {
  brand: "bg-brand-100 text-brand-600",
  green: "bg-green-100 text-green-600",
  amber: "bg-amber-100 text-amber-600",
  purple: "bg-purple-100 text-purple-600",
} as const;

export function AdminStats({ stats }: { stats: typeof adminStats }) {
  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map(({ key, label, value, change, icon, tone }) => {
        const Icon = ICONS[icon];
        return (
          <Card key={key} className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${TONES[tone]}`}>
                <Icon className="h-5 w-5" />
              </div>
              <span className="rounded-lg bg-green-50 px-2 py-1 text-xs font-medium text-green-600">{change}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </Card>
        );
      })}
    </div>
  );
}
