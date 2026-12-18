"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Upload, ArrowLeft } from "lucide-react";
import { useLanguage, t } from "@/lib/language-context";
import { services } from "@/lib/data";

export default function ApplyPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const { lang } = useLanguage();
  const router = useRouter();

  const service = services.find((s) => s.id === serviceId);

  const [submitting, setSubmitting] = useState(false);
  const [trackingId, setTrackingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", mobile: "", address: "" });

  if (!service) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="font-body text-muted">
          {lang === "en" ? "Service not found." : "सेवा नहीं मिली।"}
        </p>
        <Link href="/schemes" className="mt-4 inline-block text-primary hover:underline">
          {t("backHome", lang)}
        </Link>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceId: service!.id, ...form }),
      });
      const data = await res.json();
      setTrackingId(data.trackingId);
    } catch {
      setTrackingId("ESP-2026-OFFLINE");
    } finally {
      setSubmitting(false);
    }
  }

  if (trackingId) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto text-accent" size={48} />
        <h1 className="mt-5 font-display text-2xl font-semibold text-ink">
          {t("successTitle", lang)}
        </h1>
        <p className="mt-2 font-body text-sm text-muted">{t("successBody", lang)}</p>
        <p className="mt-6 inline-block rounded-md border border-border bg-surface px-5 py-3 font-mono text-lg text-primary">
          {trackingId}
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/dashboard" className="rounded-md bg-primary px-5 py-2.5 font-body text-sm text-white">
            {t("navDashboard", lang)}
          </Link>
          <Link href="/" className="rounded-md border border-border px-5 py-2.5 font-body text-sm text-ink">
            {t("backHome", lang)}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 md:px-6">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-1.5 font-body text-sm text-muted hover:text-primary"
      >
        <ArrowLeft size={15} /> {lang === "en" ? "Back" : "वापस"}
      </button>

      <h1 className="mt-4 font-display text-2xl md:text-3xl font-semibold text-ink">
        {service.name[lang]}
      </h1>
      <p className="mt-2 font-body text-sm text-muted">{service.description[lang]}</p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
        <div>
          <label htmlFor="name" className="block font-body text-sm font-medium text-ink mb-1.5">
            {t("fullName", lang)}
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 font-body text-sm text-ink focus:border-primary"
          />
        </div>

        <div>
          <label htmlFor="mobile" className="block font-body text-sm font-medium text-ink mb-1.5">
            {t("mobile", lang)}
          </label>
          <input
            id="mobile"
            type="tel"
            required
            pattern="[0-9]{10}"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 font-body text-sm text-ink focus:border-primary"
          />
        </div>

        <div>
          <label htmlFor="address" className="block font-body text-sm font-medium text-ink mb-1.5">
            {lang === "en" ? "Address" : "पता"}
          </label>
          <textarea
            id="address"
            required
            rows={3}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 font-body text-sm text-ink focus:border-primary"
          />
        </div>

        <div className="rounded-md border border-dashed border-border bg-surface px-4 py-6 text-center">
          <Upload className="mx-auto text-muted" size={22} />
          <p className="mt-2 font-body text-sm text-muted">
            {service.documentsRequired} {t("documentsNeeded", lang)}
          </p>
          <p className="font-body text-xs text-muted/70 mt-0.5">
            {lang === "en" ? "PDF or JPG, up to 5MB each" : "PDF या JPG, प्रत्येक 5MB तक"}
          </p>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded-md bg-primary px-5 py-3 font-body text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-60"
        >
          {submitting
            ? lang === "en"
              ? "Submitting…"
              : "जमा हो रहा है…"
            : t("submitApplication", lang)}
        </button>
      </form>
    </div>
  );
}
