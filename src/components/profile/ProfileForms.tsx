"use client";

import type { FormEvent, ReactNode } from "react";
import { Bell, Lock, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Textarea } from "@/components/ui/Field";
import { Toggle } from "@/components/ui/Toggle";
import { useToast } from "@/context/ToastProvider";
import type { User } from "@/types";

function SectionTitle({ icon, children, id }: { icon: ReactNode; children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mb-6 flex items-center gap-2 font-display text-lg font-bold text-gray-900">
      {icon}
      {children}
    </h2>
  );
}

export function PersonalInfoForm({ user }: { user: User }) {
  const { showToast } = useToast();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: persist with your API (FormData -> server action / fetch)
    showToast("Profile updated", "Your changes have been saved.");
  };

  return (
    <Card className="scroll-mt-24 p-6">
      <form id="personal-info" onSubmit={handleSubmit}>
        <SectionTitle icon={<UserIcon className="h-5 w-5 text-brand-600" />}>Personal Information</SectionTitle>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Input label="First Name" name="firstName" defaultValue={user.firstName} />
          <Input label="Last Name" name="lastName" defaultValue={user.lastName} />
          <Input label="Email" type="email" name="email" defaultValue={user.email} />
          <Input label="Phone" type="tel" name="phone" defaultValue={user.phone} />
          <Textarea
            label="Bio"
            name="bio"
            rows={3}
            defaultValue={user.bio}
            placeholder="Tell us about yourself..."
            wrapperClassName="sm:col-span-2"
          />
        </div>
        <div className="mt-6 flex justify-end">
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </Card>
  );
}

export function PasswordForm() {
  const { showToast } = useToast();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    // TODO: call your change-password API
    showToast("Password updated", "Your password has been changed.");
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit}>
        <SectionTitle icon={<Lock className="h-5 w-5 text-brand-600" />}>Change Password</SectionTitle>
        <div className="max-w-md space-y-4">
          <Input label="Current Password" type="password" name="current" autoComplete="current-password" required placeholder="••••••••" />
          <Input label="New Password" type="password" name="next" autoComplete="new-password" required minLength={8} placeholder="••••••••" />
          <Input label="Confirm New Password" type="password" name="confirm" autoComplete="new-password" required placeholder="••••••••" />
        </div>
        <div className="mt-6 flex justify-end">
          <Button type="submit">Update Password</Button>
        </div>
      </form>
    </Card>
  );
}

export function NotificationPreferences() {
  return (
    <Card className="p-6">
      <SectionTitle icon={<Bell className="h-5 w-5 text-brand-600" />}>Notification Preferences</SectionTitle>
      <div className="space-y-4">
        <Toggle
          name="emailNotifications"
          title="Email Notifications"
          description="Receive booking confirmations and updates via email"
          defaultChecked
        />
        <Toggle
          name="eventReminders"
          title="Event Reminders"
          description="Get reminded 24 hours before your events"
          defaultChecked
        />
        <Toggle
          name="marketingEmails"
          title="Marketing Emails"
          description="Receive promotions and new event recommendations"
        />
      </div>
    </Card>
  );
}
