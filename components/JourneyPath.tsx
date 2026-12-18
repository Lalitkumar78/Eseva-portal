"use client";

import { useLanguage, t } from "@/lib/language-context";
import { FileCheck, ShieldCheck, ClipboardCheck, BadgeCheck } from "lucide-react";

const steps = [
  { key: "step1", Icon: FileCheck },
  { key: "step2", Icon: ShieldCheck },
  { key: "step3", Icon: ClipboardCheck },
  { key: "step4", Icon: BadgeCheck },
] as const;

export default function JourneyPath() {
  const { lang } = useLanguage();

  return (
    <div className="relative">
      {/* connecting path line */}
      <svg
        className="absolute left-0 right-0 top-7 hidden md:block"
        width="100%"
        height="12"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          x1="6%"
          y1="6"
          x2="94%"
          y2="6"
          stroke="#E4E1D8"
          strokeWidth="2"
          strokeDasharray="1 10"
          strokeLinecap="round"
        />
      </svg>

      <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-4">
        {steps.map(({ key, Icon }, i) => (
          <li key={key} className="flex flex-col items-center text-center gap-3">
            <span
              className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-surface border-2 border-primary text-primary shadow-sm"
              aria-hidden="true"
            >
              <Icon size={22} strokeWidth={2} />
            </span>
            <span className="text-xs font-mono text-gold tracking-wide">
              0{i + 1}
            </span>
            <p className="font-body text-sm text-ink max-w-[10rem]">
              {t(key, lang)}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
