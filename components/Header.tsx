"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Landmark } from "lucide-react";
import { useLanguage, t } from "@/lib/language-context";

export default function Header() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setLoggedIn(Boolean(data.mobile)))
      .catch(() => setLoggedIn(false));
  }, []);

  const links = [
    { href: "/", key: "navHome" as const },
    { href: "/schemes", key: "navSchemes" as const },
    { href: "/grievance", key: "navGrievance" as const },
    { href: loggedIn ? "/dashboard" : "/login", key: "navDashboard" as const },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-white">
            <Landmark size={18} />
          </span>
          <span className="font-display text-lg font-semibold text-ink">
            {t("siteName", lang)}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-body text-sm text-ink/80 hover:text-primary transition-colors"
            >
              {t(l.key, lang)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className="hidden sm:flex rounded-full border border-border bg-surface p-0.5 text-xs font-medium"
            role="group"
            aria-label="Language selector"
          >
            <button
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                lang === "en" ? "bg-primary text-white" : "text-ink/70"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("hi")}
              aria-pressed={lang === "hi"}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                lang === "hi" ? "bg-primary text-white" : "text-ink/70"
              }`}
            >
              हिं
            </button>
          </div>

          <button
            className="md:hidden p-2 text-ink"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border px-4 py-3 flex flex-col gap-3" aria-label="Mobile">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-body text-sm text-ink py-1.5"
            >
              {t(l.key, lang)}
            </Link>
          ))}
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => setLang("en")}
              className={`rounded-full px-3 py-1.5 text-xs font-medium border ${
                lang === "en" ? "bg-primary text-white border-primary" : "border-border text-ink/70"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang("hi")}
              className={`rounded-full px-3 py-1.5 text-xs font-medium border ${
                lang === "hi" ? "bg-primary text-white border-primary" : "border-border text-ink/70"
              }`}
            >
              हिंदी
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
