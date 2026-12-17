import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0F19" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://vetosclinic.com"),
  title: {
    default: "VetOS | Veterinary Clinic & Hospital Management Software in India",
    template: "%s | VetOS",
  },
  description:
    "Veterinary clinic and hospital management software for India: pet records, SOAP notes, prescriptions, GST-ready invoices, pharmacy, appointments and WhatsApp reminders. Basic plan from ₹4,999/year with a 7-day free trial and 24/7 support.",
  applicationName: "VetOS",
  category: "software",
  keywords: [
    "veterinary software india",
    "veterinary clinic management software",
    "veterinary hospital management software",
    "vet practice management software",
    "pet clinic software",
    "pet clinic billing software india",
    "veterinary GST invoice software",
    "veterinary prescription software",
    "veterinary SOAP notes",
    "veterinary pharmacy inventory software",
    "vet clinic WhatsApp reminders",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "VetOS | Only the workflows your clinic actually uses",
    description:
      "Veterinary clinic and hospital software for India. Records, prescriptions, GST-ready invoices, pharmacy and WhatsApp reminders. Basic plan from ₹4,999/year.",
    url: "/",
    siteName: "VetOS",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VetOS | Only the workflows your clinic actually uses",
    description:
      "Veterinary clinic and hospital software for India. Basic plan from ₹4,999/year with 24/7 support.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrainsMono.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("vetos-theme");var d=t==="dark"||((!t||t==="system")&&matchMedia("(prefers-color-scheme: dark)").matches);var c=document.documentElement.classList;c.add(d?"dark":"light");c.remove(d?"light":"dark")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans antialiased selection:bg-emerald-500/30 selection:text-emerald-700 dark:selection:text-emerald-200">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
