"use client";

import { useLanguage, t } from "@/lib/language-context";

export default function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-border bg-surface mt-24">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="font-body text-sm text-muted max-w-md">
            {t("footerCompliance", lang)}
          </p>
          <nav className="flex gap-6 font-body text-sm text-ink/80" aria-label="Footer">
            <a href="#" className="hover:text-primary">{t("footerAccessibility", lang)}</a>
            <a href="#" className="hover:text-primary">{t("footerPrivacy", lang)}</a>
            <a href="#" className="hover:text-primary">{t("footerContact", lang)}</a>
          </nav>
        </div>
        <p className="mt-6 font-mono text-xs text-muted/70">
          © 2026 eSeva Portal — Government of India Digital Services Initiative
        </p>
      </div>
    </footer>
  );
}
