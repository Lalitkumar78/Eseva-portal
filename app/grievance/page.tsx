"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useLanguage, t } from "@/lib/language-context";

const wardOptions = ["Ward 1", "Ward 2", "Ward 3", "Ward 4", "Ward 5", "Ward 6", "Ward 7", "Ward 8", "Ward 9", "Ward 10"];
const categories = {
  en: ["Roads & Potholes", "Streetlights", "Water Supply", "Sanitation", "Public Health", "Other"],
  hi: ["सड़कें और गड्ढे", "स्ट्रीटलाइट", "जल आपूर्ति", "स्वच्छता", "सार्वजनिक स्वास्थ्य", "अन्य"],
};

export default function GrievancePage() {
  const { lang } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [trackingId, setTrackingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", mobile: "", category: "", ward: "", details: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/grievances", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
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
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink">
        {t("grievanceTitle", lang)}
      </h1>
      <p className="mt-2 font-body text-sm text-muted">{t("grievanceBody", lang)}</p>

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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="category" className="block font-body text-sm font-medium text-ink mb-1.5">
              {t("category", lang)}
            </label>
            <select
              id="category"
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 font-body text-sm text-ink focus:border-primary"
            >
              <option value="" disabled>
                {lang === "en" ? "Select category" : "श्रेणी चुनें"}
              </option>
              {categories[lang].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ward" className="block font-body text-sm font-medium text-ink mb-1.5">
              {t("ward", lang)}
            </label>
            <select
              id="ward"
              required
              value={form.ward}
              onChange={(e) => setForm({ ...form, ward: e.target.value })}
              className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 font-body text-sm text-ink focus:border-primary"
            >
              <option value="" disabled>
                {lang === "en" ? "Select ward" : "वार्ड चुनें"}
              </option>
              {wardOptions.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="details" className="block font-body text-sm font-medium text-ink mb-1.5">
            {t("details", lang)}
          </label>
          <textarea
            id="details"
            required
            rows={4}
            value={form.details}
            onChange={(e) => setForm({ ...form, details: e.target.value })}
            className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 font-body text-sm text-ink focus:border-primary"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded-md bg-primary px-5 py-3 font-body text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-60"
        >
          {submitting ? (lang === "en" ? "Submitting…" : "जमा हो रहा है…") : t("submit", lang)}
        </button>
      </form>
    </div>
  );
}
