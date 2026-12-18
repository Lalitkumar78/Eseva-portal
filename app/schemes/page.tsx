"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useLanguage, t } from "@/lib/language-context";
import ServiceCard from "@/components/ServiceCard";
import { services, Service } from "@/lib/data";

const filters: { key: Service["category"] | "all"; labelKey: Parameters<typeof t>[0] }[] = [
  { key: "all", labelKey: "filterAll" },
  { key: "certificate", labelKey: "filterCertificate" },
  { key: "scheme", labelKey: "filterScheme" },
  { key: "license", labelKey: "filterLicense" },
];

export default function SchemesPage() {
  const { lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Service["category"] | "all">("all");

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchesCategory = category === "all" || s.category === category;
      const matchesQuery =
        query.trim() === "" ||
        s.name[lang].toLowerCase().includes(query.toLowerCase()) ||
        s.description[lang].toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category, lang]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">
        {t("servicesTitle", lang)}
      </h1>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-md">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder", lang)}
            aria-label={t("searchPlaceholder", lang)}
            className="w-full rounded-md border border-border bg-surface py-2.5 pl-9 pr-3 font-body text-sm text-ink placeholder:text-muted focus:border-primary"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setCategory(f.key)}
              aria-pressed={category === f.key}
              className={`rounded-full border px-4 py-1.5 font-body text-sm transition-colors ${
                category === f.key
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-surface text-ink/70 hover:border-primary"
              }`}
            >
              {t(f.labelKey, lang)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {filtered.map((s) => (
          <ServiceCard key={s.id} service={s} />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-16 text-center font-body text-sm text-muted">
            {lang === "en" ? "No services match your search." : "आपकी खोज से कोई सेवा मेल नहीं खाती।"}
          </p>
        )}
      </div>
    </div>
  );
}
