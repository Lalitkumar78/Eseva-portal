"use client";

import Link from "next/link";
import { Clock, FileText, ArrowUpRight } from "lucide-react";
import { useLanguage, t } from "@/lib/language-context";
import type { Service } from "@/lib/data";

const categoryColor: Record<Service["category"], string> = {
  certificate: "bg-primary/10 text-primary",
  scheme: "bg-accent/10 text-accent",
  license: "bg-gold/15 text-gold",
  grievance: "bg-danger/10 text-danger",
};

export default function ServiceCard({ service }: { service: Service }) {
  const { lang } = useLanguage();

  return (
    <div className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-5 transition-shadow hover:shadow-md">
      <div>
        <span
          className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium capitalize ${categoryColor[service.category]}`}
        >
          {service.category}
        </span>
        <h3 className="mt-3 font-display text-lg font-semibold text-ink">
          {service.name[lang]}
        </h3>
        <p className="mt-1.5 font-body text-sm text-muted leading-relaxed">
          {service.description[lang]}
        </p>
      </div>

      <div className="mt-5 flex items-center gap-4 text-xs text-muted font-mono">
        <span className="flex items-center gap-1">
          <Clock size={13} /> {service.avgDays} {t("days", lang)}
        </span>
        <span className="flex items-center gap-1">
          <FileText size={13} /> {service.documentsRequired} {t("documentsNeeded", lang)}
        </span>
      </div>

      <Link
        href={`/apply/${service.id}`}
        className="mt-4 inline-flex items-center gap-1 font-body text-sm font-medium text-primary hover:gap-2 transition-all"
      >
        {t("apply", lang)} <ArrowUpRight size={15} />
      </Link>
    </div>
  );
}
