import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { NotificationPreferences, PasswordForm, PersonalInfoForm } from "@/components/profile/ProfileForms";
import { ProfileSidebar } from "@/components/profile/ProfileSidebar";
import { getBookings, getCurrentUser } from "@/lib/data";

export const metadata: Metadata = { title: "My Profile" };

export default async function ProfilePage() {
  const [user, bookings] = await Promise.all([getCurrentUser(), getBookings()]);

  return (
    <Container className="max-w-5xl py-10">
      <ProfileHeader user={user} />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <PersonalInfoForm user={user} />
          <PasswordForm />
          <NotificationPreferences />
        </div>
        <ProfileSidebar user={user} totalBookings={bookings.length} />
      </div>
    </Container>
  );
}
