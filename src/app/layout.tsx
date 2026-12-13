import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BookingModalProvider } from "@/context/BookingModalProvider";
import { ToastProvider } from "@/context/ToastProvider";
import "./globals.css";

import { QueryProviders } from "./providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: { default: "EventHub — Ticket Booking System", template: "%s | EventHub" },
  description: "Discover and book tickets for concerts, conferences, sports and theatre.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col">
        <QueryProviders>
          <ToastProvider>
          <BookingModalProvider>
            <Navbar />
            <main className="flex-1 pt-16">{children}</main>
            <Footer />
          </BookingModalProvider>
        </ToastProvider>
        </QueryProviders>
      </body>
    </html>
  );
}
