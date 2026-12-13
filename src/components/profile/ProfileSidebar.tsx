import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CATEGORIES } from "@/lib/constants";
import type { User } from "@/types";

export function ProfileSidebar({ user, totalBookings }: { user: User; totalBookings: number }) {
  const rows = [
    { label: "Member Since", value: user.memberSince },
    { label: "Total Bookings", value: String(totalBookings) },
    { label: "Events Attended", value: String(user.eventsAttended) },
  ];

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
            <dd><Badge className="bg-brand-100 text-brand-700">{user.accountType}</Badge></dd>
          </div>
        </dl>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4 font-display text-lg font-bold text-gray-900">Favorite Categories</h3>
        <div className="flex flex-wrap gap-2">
          {user.favoriteCategories.map((key) => (
            <span key={key} className={`rounded-xl px-3 py-1.5 text-sm font-medium ${CATEGORIES[key].chip}`}>
              {CATEGORIES[key].emoji} {CATEGORIES[key].pluralLabel}
            </span>
          ))}
        </div>
      </Card>

      <Card className="border-red-100 p-6">
        <h3 className="mb-2 font-display text-lg font-bold text-red-600">Danger Zone</h3>
        <p className="mb-4 text-sm text-gray-500">Once you delete your account, there is no going back.</p>
        <Button variant="danger-outline" fullWidth>
          Delete Account
        </Button>
      </Card>
    </div>
  );
}
