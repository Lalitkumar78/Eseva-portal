"use client";

import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { useLanguage, t } from "@/lib/language-context";
import JourneyPath from "@/components/JourneyPath";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/lib/data";

export default function HomePage() {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 md:px-6 md:pt-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-gold mb-4">
            {t("tagline", lang)}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-tight">
            {t("heroTitle", lang)}
          </h1>
          <p className="mt-5 font-body text-base md:text-lg text-muted leading-relaxed max-w-xl">
            {t("heroBody", lang)}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/schemes"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-body text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              {t("ctaApply", lang)} <ArrowRight size={16} />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 font-body text-sm font-medium text-ink hover:border-primary transition-colors"
            >
              <Search size={16} /> {t("ctaTrack", lang)}
            </Link>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-3 gap-6 border-t border-border pt-8 max-w-xl">
          <div>
            <p className="font-display text-2xl md:text-3xl font-semibold text-primary">40+</p>
            <p className="font-body text-xs md:text-sm text-muted mt-1">{t("statServices", lang)}</p>
          </div>
          <div>
            <p className="font-display text-2xl md:text-3xl font-semibold text-primary">3.2</p>
            <p className="font-body text-xs md:text-sm text-muted mt-1">{t("statDays", lang)}</p>
          </div>
          <div>
            <p className="font-display text-2xl md:text-3xl font-semibold text-primary">12</p>
            <p className="font-body text-xs md:text-sm text-muted mt-1">{t("statLang", lang)}</p>
          </div>
        </div>
      </section>

      {/* Signature: journey path */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <h2 className="font-display text-xl md:text-2xl font-semibold text-ink text-center mb-10">
            {t("journeyTitle", lang)}
          </h2>
          <JourneyPath />
        </div>
      </section>

      {/* Services preview */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-xl md:text-2xl font-semibold text-ink">
            {t("servicesTitle", lang)}
          </h2>
          <Link href="/schemes" className="font-body text-sm text-primary hover:underline">
            {lang === "en" ? "View all" : "सभी देखें"}
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section>
    </div>
  );
}
