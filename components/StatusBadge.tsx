"use client";

import { useLanguage, t } from "@/lib/language-context";
import type { TrackedRequest } from "@/lib/data";

const styles: Record<TrackedRequest["status"], string> = {
  submitted: "bg-primary/10 text-primary",
  under_review: "bg-gold/15 text-gold",
  approved: "bg-accent/10 text-accent",
  resolved: "bg-accent/10 text-accent",
  rejected: "bg-danger/10 text-danger",
};

const labelKey: Record<TrackedRequest["status"], "statusSubmitted" | "statusUnderReview" | "statusApproved" | "statusRejected" | "statusResolved"> = {
  submitted: "statusSubmitted",
  under_review: "statusUnderReview",
  approved: "statusApproved",
  rejected: "statusRejected",
  resolved: "statusResolved",
};

export default function StatusBadge({ status }: { status: TrackedRequest["status"] }) {
  const { lang } = useLanguage();
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}>
      {t(labelKey[status], lang)}
    </span>
  );
}
