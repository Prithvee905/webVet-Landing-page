"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useBooking } from "./Booking";

export const navLinks = [
  { label: "Product", href: "/#product" },
  { label: "Customization", href: "/#customization", desktopOnly: true },
  { label: "How It Works", href: "/#how-it-works", desktopOnly: true },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]" aria-hidden>
      <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/vetos-mark.png" alt="" width={476} height={262} className="h-7 w-auto" />
      <span className="flex items-center text-lg font-extrabold tracking-tight">
        <span className="text-brand">VET</span>
        <span className="ml-1 rounded-[4px] bg-ink px-1.5 py-0.5 text-accent dark:bg-surface">OS</span>
      </span>
    </span>
  );
}

export default function Header() {
  const { openBooking } = useBooking();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <><ScrollProgress />
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? "border-b border-line bg-page/90 backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="VetOS home" className="rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"><Logo /></Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-soft transition-colors hover:text-fg">{l.label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openBooking("clinic")}
            className="rounded-lg bg-accent px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-accent-hi"
          >
            Book a Demo
          </button>
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`}
            className="rounded-lg border border-line2 p-2 text-fg hover:bg-hover"
          >
            {resolvedTheme === "dark" ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
          </button>
          <button
            type="button"
            className="rounded-lg p-2 text-fg hover:bg-hover lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line px-4 pb-5 pt-2 lg:hidden">
          <ul>
            {navLinks.map((l) => (
              <li key={l.href} className={"desktopOnly" in l ? "max-sm:hidden" : ""}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-base text-fg hover:bg-hover">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header></>
  );
}
