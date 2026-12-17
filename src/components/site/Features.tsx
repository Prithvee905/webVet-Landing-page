import React from "react";
import Section from "./Section";
import { features, statusLabel, type FeatureStatus } from "@/config/site";

const tone: Record<FeatureStatus, string> = {
  available: "border-emerald-400/30 bg-emerald-400/10 text-brand",
  "by-arrangement": "border-sky-400/30 bg-sky-400/10 text-info",
  planned: "border-slate-400/30 bg-slate-400/10 text-soft",
};

export default function Features() {
  return (
    <Section
      id="features"
      eyebrow="Features"
      title="What VetOS covers"
      intro="Everything listed here is available today."
      tone="alt"
    >
      <ul className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-3">
        {features.map((f) => (
          <li key={f.title} className="lift flex flex-col rounded-xl border border-line bg-surface p-3 sm:rounded-2xl sm:p-6">
            <span className={`mb-4 hidden w-fit sm:block rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${tone[f.status]}`}>{statusLabel[f.status]}</span>
            <h3 className="text-[13px] font-medium leading-snug text-fg sm:text-base">{f.title}</h3>
            <p className="mt-2 hidden text-sm leading-relaxed text-muted sm:block">{f.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
