"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Check,
} from "lucide-react";
import { TrialFormData } from "@/types";
import { submitLead, mailtoFallback, type LeadResult } from "@/lib/lead";
import { site } from "@/config/site";
import { Logo } from "@/components/site/Header";

export default function TrialPage() {
  const [formData, setFormData] = useState<TrialFormData>({
    clinicName: "",
    ownerName: "",
    email: "",
    phone: "",
    city: "",
    state: "Karnataka",
    clinicType: "Single OPD Clinic",
    termsAccepted: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.clinicName.trim()) {
      newErrors.clinicName = "Clinic name is required";
    }
    if (!formData.ownerName.trim()) {
      newErrors.ownerName = "Chief veterinarian / owner name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    const cleanPhone = formData.phone.replace(/[\s\-+]/g, "");
    const indianRegex = /^(91)?[6789]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "Mobile number is required";
    } else if (!indianRegex.test(cleanPhone)) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.termsAccepted) {
      newErrors.terms = "You must accept the terms of trial use";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [result, setResult] = useState<LeadResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const r = await submitLead("trial", { ...formData });
    setIsSubmitting(false);
    setResult(r);
    setIsSuccess(r.status !== "error");
  };

  return (
    <div className="min-h-screen bg-page text-fg py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors">

      <div className="relative max-w-4xl mx-auto">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-faint hover:text-fg dark:hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to VetOS Overview
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Description Column */}
          <div className="lg:col-span-5 space-y-6">
            <Logo />

            <div>
              <h1 className="text-3xl font-extrabold text-fg tracking-tight">
                Start Your 7-Day Free Trial
              </h1>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                Try VetOS for 7 days. Tell us about your practice, and the VetOS team will set up your trial and contact you.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 text-xs text-soft">
                <div className="w-5 h-5 rounded-full bg-brand/20 text-brand dark:text-brand flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <span>SOAP notes with reusable templates</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-soft">
                <div className="w-5 h-5 rounded-full bg-brand/20 text-brand dark:text-brand flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <span>Prescriptions and GST-ready invoices</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-soft">
                <div className="w-5 h-5 rounded-full bg-brand/20 text-brand dark:text-brand flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <span>No credit card required</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface border border-line text-xs text-muted shadow-sm">
              <span className="text-fg font-semibold block mb-1">
                After the trial:
              </span>
              The Basic plan starts at <strong className="text-brand dark:text-brand">₹4,999/year</strong> (about ₹13.70/day), with 24/7 support.
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-surface border border-line rounded-2xl p-6 sm:p-8 shadow-xl">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <h2 className="text-lg font-bold text-fg mb-2">
                  Practice Registration Details
                </h2>

                <div>
                  <label htmlFor="clinicName" className="block text-xs font-semibold text-soft mb-1">
                    Clinic / Hospital Name *
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-2.5 w-4 h-4 text-faint" />
                    <input
                      id="clinicName"
                      type="text"
                      placeholder="e.g. Cessna Pet Hospital"
                      value={formData.clinicName}
                      onChange={(e) => setFormData({ ...formData, clinicName: e.target.value })}
                      className={`w-full pl-9 pr-3 py-2 bg-page border ${
                        errors.clinicName ? "border-rose-500" : "border-line2"
                      } rounded-lg text-sm text-fg placeholder-[var(--faint)] focus:outline-none focus:border-brand transition`}
                    />
                  </div>
                  {errors.clinicName && (
                    <p className="text-rose-500 text-xs mt-1">{errors.clinicName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="ownerName" className="block text-xs font-semibold text-soft mb-1">
                    Chief Veterinarian / Owner Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-faint" />
                    <input
                      id="ownerName"
                      type="text"
                      placeholder="Dr. Rajesh Kumar"
                      value={formData.ownerName}
                      onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                      className={`w-full pl-9 pr-3 py-2 bg-page border ${
                        errors.ownerName ? "border-rose-500" : "border-line2"
                      } rounded-lg text-sm text-fg placeholder-[var(--faint)] focus:outline-none focus:border-brand transition`}
                    />
                  </div>
                  {errors.ownerName && (
                    <p className="text-rose-500 text-xs mt-1">{errors.ownerName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-soft mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 w-4 h-4 text-faint" />
                      <input
                        id="email"
                        type="email"
                        placeholder="rajesh@vetclinic.in"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full pl-9 pr-3 py-2 bg-page border ${
                          errors.email ? "border-rose-500" : "border-line2"
                        } rounded-lg text-sm text-fg placeholder-[var(--faint)] focus:outline-none focus:border-brand transition`}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-rose-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-soft mb-1">
                      WhatsApp Number (India) *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-2.5 w-4 h-4 text-faint" />
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+91 98450 12345"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full pl-9 pr-3 py-2 bg-page border ${
                          errors.phone ? "border-rose-500" : "border-line2"
                        } rounded-lg text-sm text-fg placeholder-[var(--faint)] focus:outline-none focus:border-brand transition`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-rose-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="city" className="block text-xs font-semibold text-soft mb-1">
                      City *
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-faint" />
                      <input
                        id="city"
                        type="text"
                        placeholder="Bengaluru"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className={`w-full pl-9 pr-3 py-2 bg-page border ${
                          errors.city ? "border-rose-500" : "border-line2"
                        } rounded-lg text-sm text-fg focus:outline-none focus:border-brand transition`}
                      />
                    </div>
                    {errors.city && (
                      <p className="text-rose-500 text-xs mt-1">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="state" className="block text-xs font-semibold text-soft mb-1">
                      State
                    </label>
                    <select
                      id="state"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-3 py-2 bg-page border border-line2 rounded-lg text-sm text-fg focus:outline-none focus:border-brand transition"
                    >
                      <option value="Karnataka">Karnataka</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Telangana">Telangana</option>
                      <option value="Kerala">Kerala</option>
                      <option value="Other">Other State</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="clinicType" className="block text-xs font-semibold text-soft mb-1">
                      Practice Scope
                    </label>
                    <select
                      id="clinicType"
                      value={formData.clinicType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          clinicType: e.target.value as TrialFormData["clinicType"],
                        })
                      }
                      className="w-full px-3 py-2 bg-page border border-line2 rounded-lg text-sm text-fg focus:outline-none focus:border-brand transition"
                    >
                      <option value="Single OPD Clinic">Single OPD Clinic</option>
                      <option value="Multi-Doctor Hospital">Multi-Doctor</option>
                      <option value="24/7 Emergency & Inpatient">24/7 Inpatient</option>
                      <option value="Mobile Pet Practice">Mobile Practice</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={formData.termsAccepted}
                      onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-line2 text-brand focus:ring-brand"
                    />
                    <span className="text-xs text-muted">
                      I agree to the Terms of Service and Privacy Policy.
                    </span>
                  </label>
                  {errors.terms && (
                    <p className="text-rose-500 text-xs mt-1">{errors.terms}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-ink bg-accent hover:bg-accent-hi active:bg-brand transition flex items-center justify-center gap-2 shadow-lg shadow-brand/20 disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>Request 7-Day Free Trial</>
                  )}
                </button>
              </form>
            ) : (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-brand/20 border border-brand/40 flex items-center justify-center text-brand dark:text-brand">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-fg">
                  {result?.status === "sent" ? "Trial request sent" : "Trial request not sent yet"}
                </h3>
                <p className="text-sm text-muted max-w-md mx-auto">
                  {result?.status === "sent"
                    ? <>We received the request for <strong className="text-fg">{formData.clinicName}</strong>. No workspace exists until the VetOS team contacts you.</>
                    : <>Your details for <strong className="text-fg">{formData.clinicName}</strong> are valid, but online trial signup is not connected yet, so nothing has been submitted.</>}
                </p>

                <div className="p-4 bg-alt border border-line rounded-xl text-left text-xs text-muted space-y-2">
                  <div className="flex items-center gap-2 text-brand dark:text-brand font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{result?.status === "sent" ? "What happens next" : "Integration pending"}</span>
                  </div>
                  <p>
                    {result?.status === "sent"
                      ? "A VetOS team member will get in touch using the details below."
                      : <>Please email your request to <a className="underline" href={mailtoFallback(`VetOS trial request: ${formData.clinicName}`, { Clinic: formData.clinicName, Name: formData.ownerName, Email: formData.email, Phone: formData.phone, City: formData.city })}>{site.supportEmail}</a> and we will reply.</>}
                  </p>
                  <div className="text-[11px] text-faint pt-1 border-t border-line">
                    Contact: {formData.ownerName} • {formData.email} • {formData.phone}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/"
                    className="inline-block px-6 py-2.5 rounded-lg text-sm font-medium bg-alt hover:bg-line dark:hover:bg-line2 text-fg transition"
                  >
                    Return to Homepage
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
