"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, LogOut, Inbox } from "lucide-react";
import Link from "next/link";
import { useLanguage, t } from "@/lib/language-context";
import StatusBadge from "@/components/StatusBadge";

type Step = { label: { en: string; hi: string }; done: boolean };
type Request = {
  id: string;
  type: "application" | "grievance";
  serviceName: { en: string; hi: string };
  submittedOn: string;
  status: "submitted" | "under_review" | "approved" | "rejected" | "resolved";
  steps: Step[];
};

export default function DashboardPage() {
  const { lang } = useLanguage();
  const router = useRouter();

  const [checking, setChecking] = useState(true);
  const [mobile, setMobile] = useState<string | null>(null);
  const [requests, setRequests] = useState<Request[]>([]);
  const [dbError, setDbError] = useState(false);
  const [loadingRequests, setLoadingRequests] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (!data.mobile) {
          router.push("/login");
          return;
        }
        setMobile(data.mobile);
        setChecking(false);
      });
  }, [router]);

  useEffect(() => {
    if (!mobile) return;
    setLoadingRequests(true);
    fetch("/api/my-requests")
      .then((res) => res.json())
      .then((data) => {
        setRequests(data.requests ?? []);
        setDbError(Boolean(data.dbError));
      })
      .finally(() => setLoadingRequests(false));
  }, [mobile]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  if (checking) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center font-body text-sm text-muted">
        {lang === "en" ? "Checking your session…" : "सत्र की जांच हो रही है…"}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 md:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink">
            {t("dashboardTitle", lang)}
          </h1>
          <p className="mt-2 font-body text-sm text-muted">
            {lang === "en" ? "Logged in as" : "लॉग इन"} <span className="font-mono">{mobile}</span>
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 font-body text-sm text-ink hover:border-primary"
        >
          <LogOut size={15} /> {lang === "en" ? "Log out" : "लॉग आउट"}
        </button>
      </div>

      {dbError && (
        <div className="mt-6 rounded-md border border-gold/40 bg-gold/10 px-4 py-3 font-body text-sm text-ink">
          {lang === "en"
            ? "Database isn't connected yet, so past requests can't be loaded. Set DATABASE_URL and run npm run db:push."
            : "डेटाबेस अभी कनेक्ट नहीं है, इसलिए पुराने अनुरोध लोड नहीं हो सकते। DATABASE_URL सेट करें और npm run db:push चलाएं।"}
        </div>
      )}

      {loadingRequests && (
        <p className="mt-10 text-center font-body text-sm text-muted">
          {lang === "en" ? "Loading your requests…" : "आपके अनुरोध लोड हो रहे हैं…"}
        </p>
      )}

      {!loadingRequests && requests.length === 0 && !dbError && (
        <div className="mt-16 flex flex-col items-center text-center">
          <Inbox className="text-muted" size={32} />
          <p className="mt-3 font-body text-sm text-muted max-w-sm">
            {lang === "en"
              ? "No requests yet for this mobile number. Applications and grievances you submit will show up here."
              : "इस मोबाइल नंबर के लिए अभी कोई अनुरोध नहीं है। आपके द्वारा जमा किए गए आवेदन और शिकायतें यहां दिखेंगी।"}
          </p>
          <Link href="/schemes" className="mt-4 font-body text-sm text-primary hover:underline">
            {lang === "en" ? "Browse services" : "सेवाएं देखें"}
          </Link>
        </div>
      )}

      <div className="mt-10 flex flex-col gap-6">
        {requests.map((req) => (
          <div key={req.id} className="rounded-lg border border-border bg-surface p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-muted">{req.id}</p>
                <h2 className="mt-1 font-display text-lg font-semibold text-ink">
                  {req.serviceName[lang]}
                </h2>
                <p className="mt-0.5 font-body text-xs text-muted">
                  {lang === "en" ? "Submitted on" : "जमा किया गया"} {req.submittedOn}
                </p>
              </div>
              <StatusBadge status={req.status} />
            </div>

            <ol className="mt-6 flex flex-col gap-0">
              {req.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-[10px] ${
                        step.done
                          ? "border-accent bg-accent text-white"
                          : "border-border bg-surface text-muted"
                      }`}
                    >
                      {step.done ? <Check size={12} /> : i + 1}
                    </span>
                    {i < req.steps.length - 1 && (
                      <span
                        className={`w-0.5 flex-1 ${step.done ? "bg-accent" : "bg-border"}`}
                        style={{ minHeight: "1.75rem" }}
                      />
                    )}
                  </div>
                  <div className="pb-6">
                    <p className={`font-body text-sm ${step.done ? "text-ink" : "text-muted"}`}>
                      {step.label[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
