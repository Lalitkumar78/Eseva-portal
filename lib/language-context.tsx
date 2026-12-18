"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "en" | "hi";

type Dictionary = Record<string, { en: string; hi: string }>;

export const dict: Dictionary = {
  skipToContent: { en: "Skip to main content", hi: "मुख्य सामग्री पर जाएं" },
  siteName: { en: "eSeva Portal", hi: "ई-सेवा पोर्टल" },
  tagline: { en: "One portal. Every citizen service.", hi: "एक पोर्टल। हर नागरिक सेवा।" },
  navHome: { en: "Home", hi: "होम" },
  navSchemes: { en: "Schemes & Certificates", hi: "योजनाएं और प्रमाण पत्र" },
  navGrievance: { en: "Grievance", hi: "शिकायत" },
  navDashboard: { en: "Track My Requests", hi: "मेरे अनुरोध ट्रैक करें" },
  heroTitle: { en: "Every service, one journey.", hi: "हर सेवा, एक यात्रा।" },
  heroBody: {
    en: "Apply for certificates, welfare schemes and licenses online — and follow every step from submission to resolution, in your language.",
    hi: "प्रमाण पत्र, कल्याण योजनाओं और लाइसेंस के लिए ऑनलाइन आवेदन करें — और आवेदन से समाधान तक हर कदम को अपनी भाषा में देखें।",
  },
  ctaApply: { en: "Browse services", hi: "सेवाएं देखें" },
  ctaTrack: { en: "Track a request", hi: "अनुरोध ट्रैक करें" },
  statServices: { en: "Services online", hi: "ऑनलाइन सेवाएं" },
  statDays: { en: "Avg. days saved per visit avoided", hi: "प्रति यात्रा औसत बचे दिन" },
  statLang: { en: "Languages supported", hi: "समर्थित भाषाएं" },
  journeyTitle: { en: "How your request moves", hi: "आपका अनुरोध कैसे आगे बढ़ता है" },
  step1: { en: "Submit online", hi: "ऑनलाइन जमा करें" },
  step2: { en: "Verified by department", hi: "विभाग द्वारा सत्यापित" },
  step3: { en: "Reviewed by officer", hi: "अधिकारी द्वारा समीक्षा" },
  step4: { en: "Resolved & notified", hi: "समाधान और सूचना" },
  servicesTitle: { en: "Services & schemes", hi: "सेवाएं और योजनाएं" },
  searchPlaceholder: { en: "Search for a certificate, license, or scheme…", hi: "प्रमाण पत्र, लाइसेंस या योजना खोजें…" },
  filterAll: { en: "All", hi: "सभी" },
  filterCertificate: { en: "Certificates", hi: "प्रमाण पत्र" },
  filterScheme: { en: "Schemes", hi: "योजनाएं" },
  filterLicense: { en: "Licenses", hi: "लाइसेंस" },
  apply: { en: "Apply now", hi: "अभी आवेदन करें" },
  avgProcessing: { en: "avg. processing", hi: "औसत प्रक्रिया" },
  days: { en: "days", hi: "दिन" },
  documentsNeeded: { en: "documents needed", hi: "दस्तावेज़ आवश्यक" },
  grievanceTitle: { en: "Raise a grievance", hi: "शिकायत दर्ज करें" },
  grievanceBody: {
    en: "Report a civic issue or complaint about a service. You'll receive a tracking ID immediately.",
    hi: "किसी नागरिक समस्या या सेवा संबंधी शिकायत की रिपोर्ट करें। आपको तुरंत एक ट्रैकिंग आईडी प्राप्त होगी।",
  },
  fullName: { en: "Full name", hi: "पूरा नाम" },
  mobile: { en: "Mobile number", hi: "मोबाइल नंबर" },
  category: { en: "Category", hi: "श्रेणी" },
  ward: { en: "Ward / Area", hi: "वार्ड / क्षेत्र" },
  details: { en: "Describe the issue", hi: "समस्या का विवरण दें" },
  submit: { en: "Submit grievance", hi: "शिकायत जमा करें" },
  submitApplication: { en: "Submit application", hi: "आवेदन जमा करें" },
  dashboardTitle: { en: "Track my requests", hi: "मेरे अनुरोध ट्रैक करें" },
  dashboardBody: {
    en: "Real-time status of every application and grievance you've submitted.",
    hi: "आपके द्वारा जमा किए गए हर आवेदन और शिकायत की वास्तविक समय स्थिति।",
  },
  statusSubmitted: { en: "Submitted", hi: "जमा किया गया" },
  statusUnderReview: { en: "Under review", hi: "समीक्षाधीन" },
  statusApproved: { en: "Approved", hi: "स्वीकृत" },
  statusRejected: { en: "Rejected", hi: "अस्वीकृत" },
  statusResolved: { en: "Resolved", hi: "समाधान हो गया" },
  footerAccessibility: { en: "Accessibility Statement", hi: "पहुंच वक्तव्य" },
  footerPrivacy: { en: "Privacy Policy", hi: "गोपनीयता नीति" },
  footerContact: { en: "Contact", hi: "संपर्क करें" },
  footerCompliance: {
    en: "This website conforms to GIGW 3.0 guidelines and WCAG 2.1 Level AA.",
    hi: "यह वेबसाइट GIGW 3.0 दिशानिर्देशों और WCAG 2.1 लेवल AA के अनुरूप है।",
  },
  successTitle: { en: "Request received", hi: "अनुरोध प्राप्त हुआ" },
  successBody: {
    en: "Save this tracking ID to check your status anytime.",
    hi: "अपनी स्थिति कभी भी जांचने के लिए यह ट्रैकिंग आईडी सहेजें।",
  },
  backHome: { en: "Back to home", hi: "होम पर वापस जाएं" },
};

export function t(key: keyof typeof dict, lang: Lang): string {
  return dict[key]?.[lang] ?? key;
}

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
}>({ lang: "en", setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("eseva-lang") as Lang | null;
    if (saved === "en" || saved === "hi") setLang(saved);
  }, []);

  const update = (l: Lang) => {
    setLang(l);
    window.localStorage.setItem("eseva-lang", l);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: update }}>
      <div lang={lang} className={lang === "hi" ? "font-devanagari" : ""}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
