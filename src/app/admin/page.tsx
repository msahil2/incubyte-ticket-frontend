import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { adminStats, getEvents } from "@/lib/data";

export const metadata: Metadata = { title: "Admin Dashboard" };

export default async function AdminPage() {
  const events = await getEvents();
  return <AdminDashboard events={events} stats={adminStats} />;
}
