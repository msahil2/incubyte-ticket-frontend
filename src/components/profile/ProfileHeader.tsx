import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { User } from "@/types";

export function ProfileHeader({ user }: { user: User }) {
  return (
    <div className="mb-8 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
      <div className="relative h-32 bg-gradient-to-r from-brand-500 via-purple-500 to-pink-500">
        <div className="absolute inset-0 opacity-30" aria-hidden="true">
          <div className="absolute left-20 top-4 h-24 w-24 rounded-full bg-white blur-2xl" />
          <div className="absolute bottom-0 right-32 h-32 w-32 rounded-full bg-yellow-300 blur-2xl" />
        </div>
      </div>
      <div className="relative -mt-12 px-6 pb-6 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-gradient-to-br from-brand-400 to-purple-600 text-3xl font-bold text-white shadow-lg">
            {user.firstName[0]}
            {user.lastName[0]}
          </div>
          <div className="flex-1">
            <h1 className="font-display text-2xl font-bold text-gray-900">
              {user.firstName} {user.lastName}
            </h1>
            <p className="text-gray-500">{user.email}</p>
          </div>
          <a href="#personal-info">
            <Button size="md">
              <Pencil className="h-4 w-4" /> Edit Profile
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
