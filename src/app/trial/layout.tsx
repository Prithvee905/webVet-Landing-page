import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start a 7-Day Free Trial",
  description: "Try the VetOS Basic plan free for 7 days. Veterinary clinic software for India with records, prescriptions, GST-ready invoices, WhatsApp reminders and 24/7 support. No credit card required.",
  alternates: { canonical: "/trial" },
};

export default function TrialLayout({ children }: { children: React.ReactNode }) {
  return children;
}
