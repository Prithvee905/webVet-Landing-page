"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const pets = [
  { id: "dog", src: "/vetos-dog.png", name: "Biscuit", species: "dog", say: "Woof!" },
  { id: "cat", src: "/vetos-cat.png", name: "Mochi", species: "cat", say: "Meow!" },
];

/** The two faces from the VetOS logo, as pets that look toward the pointer and
 *  hop when you tap them. All motion is skipped for reduced-motion users. */
export default function Pets() {
  const box = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [poked, setPoked] = useState<string | null>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = box.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const clamp = (n: number) => Math.max(-1, Math.min(1, n));
        setTilt({
          x: clamp((e.clientX - (r.left + r.width / 2)) / 340),
          y: clamp((e.clientY - (r.top + r.height / 2)) / 340),
        });
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!poked) return;
    const t = setTimeout(() => setPoked(null), 1500);
    return () => clearTimeout(t);
  }, [poked]);

  const said = pets.find((p) => p.id === poked);

  return (
    <div className="mt-7 sm:mt-8">
      <div ref={box} className="flex items-center justify-center gap-5">
        {pets.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPoked(p.id)}
            aria-label={`${p.name} the ${p.species}, say hello`}
            className="relative rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <span
              className="pet-tilt block"
              style={{ transform: `translate(${tilt.x * (i ? 9 : 6)}px, ${tilt.y * 5}px)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt=""
                width={176}
                height={176}
                style={{ animationDelay: i ? "-3s" : undefined }}
                className={`pet h-[60px] w-[60px] rounded-full bg-surface shadow-md ring-1 ring-line sm:h-[76px] sm:w-[76px] ${poked === p.id ? "pet-hop" : ""}`}
              />
            </span>
            <span
              aria-hidden
              className={`pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-ink transition-opacity duration-200 ${
                poked === p.id ? "opacity-100" : "opacity-0"
              }`}
            >
              {p.say}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-center text-xs text-faint">
        Say hello to Biscuit and Mochi, the demo patients in our{" "}
        <Link href="/#product" className="text-brand underline underline-offset-2">
          product tour
        </Link>
        .
      </p>
      <span className="sr-only" aria-live="polite">
        {said ? `${said.name} the ${said.species} says ${said.say}` : ""}
      </span>
    </div>
  );
}
