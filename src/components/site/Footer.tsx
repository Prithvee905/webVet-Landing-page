"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "./Header";
import { useBooking } from "./Booking";
import { site } from "@/config/site";

const link = "text-sm text-muted transition-colors hover:text-fg";

export default function Footer() {
  const { openBooking } = useBooking();
  return (
    <footer className="border-t border-line bg-page">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:gap-10 sm:px-6 sm:py-14 md:grid-cols-4 lg:px-8">
        <div className="max-md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">Your clinic. Your workflow. Your software.</p>
        </div>
        <nav aria-label="Product">
          <h2 className="mb-3 text-sm font-medium text-fg">Product</h2>
          <ul className="space-y-2">
            <li><Link className={link} href="/#product">Product tour</Link></li>
            <li><Link className={link} href="/#features">Features</Link></li>
            <li className="max-sm:hidden"><Link className={link} href="/#customization">Customization</Link></li>
            <li><Link className={link} href="/#pricing">Pricing</Link></li>
          </ul>
        </nav>
        <nav aria-label="Contact" className="max-md:col-span-2 max-md:row-start-3">
          <h2 className="mb-3 text-sm font-medium text-fg">Get in touch</h2>
          <ul className="space-y-2">
            <li><button type="button" className={link} onClick={() => openBooking("clinic")}>Book a demo</button></li>
            <li><button type="button" className={link} onClick={() => openBooking("hospital")}>Enterprise inquiries</button></li>
            <li><a className={link} href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a></li>
          </ul>
        </nav>
        <nav aria-label="Resources">
          <h2 className="mb-3 text-sm font-medium text-fg">Resources</h2>
          <ul className="space-y-2">
            <li><Link className={link} href="/docs">Documentation</Link></li>
            <li><Link className={link} href="/privacy">Privacy Policy</Link></li>
            <li><Link className={link} href="/terms">Terms of Service</Link></li>
            <li><Link className={link} href="/data-deletion">Data Deletion</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line px-4 py-6 text-center text-xs text-faint">
        Interface previews on this site use fictional data. © VetOS
      </div>
    </footer>
  );
}
