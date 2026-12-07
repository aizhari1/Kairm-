"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { karam } from "@/lib/karam";

const WORDS = {
  en: ["Story.", "Reel.", "Film.", "Cut."],
  ar: ["حكاية.", "ريل.", "فيلم.", "قصة."],
};

const PREFIX = {
  en: "From Footage to",
  ar: "من اللقطة إلى",
};

const CTA = {
  en: { primary: "Watch the work", secondary: "Book a call", sub: "I cut raw footage into stories people watch to the end." },
  ar: { primary: "شوف الأعمال", secondary: "احجز مكالمة", sub: "بحوّل اللقطات الخام لحكايات الناس بتشوفها للآخر." },
};

/** Agency-style hero: rotating headline + portrait. */
export function EditorHero({ locale }: { locale: string }) {
  const k = locale === "ar" ? "ar" : "en";
  const words = WORDS[k];
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);

  const c = CTA[k];

  return (
    <section className="relative mx-auto max-w-6xl px-5 pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-5 text-sm font-medium text-muted">
          {karam.role[k]} · {karam.tools.slice(0, 2).join(" · ")}
        </p>

        <h1 className="font-display text-[clamp(2.6rem,8vw,5.5rem)] leading-[1.05] tracking-tight text-ink">
          <span className="block">{PREFIX[k]}</span>
          <span key={words[i]} className="hero-rotate inline-block min-w-[4ch] transition-opacity duration-300">
            {words[i]}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-muted md:text-xl">{c.sub}</p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/${locale}/portfolio`}
            className="inline-flex h-12 items-center rounded-full bg-brand px-7 text-sm font-bold text-ink shadow-[0_10px_30px_rgba(200,240,0,0.45)] transition hover:brightness-105"
          >
            {c.primary}
            <span className="ms-2" aria-hidden>
              →
            </span>
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex h-12 items-center rounded-full border border-black/10 bg-white px-7 text-sm font-semibold text-ink transition hover:border-black/30"
          >
            {c.secondary}
          </Link>
        </div>
      </div>

      {/* Portrait strip under hero */}
      <div className="mx-auto mt-16 grid max-w-5xl items-end gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <div className="relative overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_20px_50px_rgba(10,10,10,0.08)]">
          <div className="relative aspect-[16/10] w-full">
            {karam.photo ? (
              <Image
                src={karam.photo}
                alt={karam.name}
                fill
                priority
                sizes="(min-width: 768px) 40rem, 100vw"
                className="object-cover object-top"
              />
            ) : (
              <div className="grid size-full place-items-center bg-gradient-to-br from-[#ecece8] to-white">
                <span className="font-display text-8xl text-ink/20">K</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            <span className="absolute bottom-4 start-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold backdrop-blur">
              {karam.name} · {karam.role[k]}
            </span>
          </div>
        </div>

        <div className="rounded-[28px] border border-black/5 bg-white p-7 shadow-[0_20px_50px_rgba(10,10,10,0.06)] md:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted">
            {locale === "ar" ? "أدوات الشغل" : "Toolkit"}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {karam.tools.map((tool) => (
              <li key={tool} className="rounded-full border border-black/8 bg-[#f6f6f3] px-3 py-1.5 text-sm font-medium">
                {tool}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] leading-relaxed text-muted">{karam.bio[k]}</p>
          <Link href={`/${locale}/about`} className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-ink">
            {locale === "ar" ? "اعرف أكتر" : "More about me"}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
