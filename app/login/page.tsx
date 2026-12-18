"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Mail } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function LoginPage() {
  const { lang } = useLanguage();
  const router = useRouter();

  const [step, setStep] = useState<"details" | "otp">("details");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [demoOtp, setDemoOtp] = useState<string | null>(null);
  const [sentVia, setSentVia] = useState<"email" | "demo" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function sendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setSentVia(data.via);
      setDemoOtp(data.via === "demo" ? data.demoOtp : null);
      setStep("otp");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, email, otp }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Incorrect OTP");
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Incorrect OTP");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-20 md:px-6">
      <div className="text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <ShieldCheck size={22} />
        </span>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink">
          {lang === "en" ? "Log in to track your requests" : "अपने अनुरोध ट्रैक करने के लिए लॉग इन करें"}
        </h1>
        <p className="mt-2 font-body text-sm text-muted">
          {lang === "en"
            ? "We'll email a one-time code to verify it's you."
            : "आपकी पहचान सत्यापित करने के लिए हम ईमेल पर एक बार का कोड भेजेंगे।"}
        </p>
      </div>

      {step === "details" && (
        <form onSubmit={sendOtp} className="mt-8 flex flex-col gap-4">
          <div>
            <label htmlFor="mobile" className="block font-body text-sm font-medium text-ink mb-1.5">
              {lang === "en" ? "Mobile number" : "मोबाइल नंबर"}
            </label>
            <input
              id="mobile"
              type="tel"
              required
              pattern="[0-9]{10}"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="9876543210"
              className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 font-body text-sm text-ink focus:border-primary"
            />
            <p className="mt-1 font-body text-xs text-muted">
              {lang === "en"
                ? "Use the same number you applied with, so we can find your requests."
                : "वही नंबर उपयोग करें जिससे आपने आवेदन किया था, ताकि हम आपके अनुरोध ढूंढ सकें।"}
            </p>
          </div>
          <div>
            <label htmlFor="email" className="block font-body text-sm font-medium text-ink mb-1.5">
              {lang === "en" ? "Email address" : "ईमेल पता"}
            </label>
            <div className="relative">
              <Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-md border border-border bg-surface py-2.5 pl-9 pr-3 font-body text-sm text-ink focus:border-primary"
              />
            </div>
          </div>
          {error && <p className="font-body text-sm text-danger">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-primary px-5 py-3 font-body text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-60"
          >
            {loading ? (lang === "en" ? "Sending…" : "भेजा जा रहा है…") : lang === "en" ? "Send OTP" : "OTP भेजें"}
          </button>
        </form>
      )}

      {step === "otp" && (
        <form onSubmit={verifyOtp} className="mt-8 flex flex-col gap-4">
          {sentVia === "email" && (
            <div className="rounded-md border border-accent/40 bg-accent/10 px-4 py-3 font-body text-sm text-ink">
              {lang === "en"
                ? `Code sent to ${email}. Check your inbox (and spam folder).`
                : `कोड ${email} पर भेजा गया। अपना इनबॉक्स (और स्पैम फ़ोल्डर) जांचें।`}
            </div>
          )}
          {demoOtp && (
            <div className="rounded-md border border-gold/40 bg-gold/10 px-4 py-3 font-body text-sm text-ink">
              {lang === "en" ? "Email not configured yet — demo OTP is " : "ईमेल अभी सेट नहीं है — डेमो OTP है "}
              <span className="font-mono font-semibold text-gold">{demoOtp}</span>
              <p className="mt-1 text-xs text-muted">
                {lang === "en"
                  ? "Add GMAIL_USER and GMAIL_APP_PASSWORD to .env to send real emails."
                  : "असली ईमेल भेजने के लिए .env में GMAIL_USER और GMAIL_APP_PASSWORD जोड़ें।"}
              </p>
            </div>
          )}
          <div>
            <label htmlFor="otp" className="block font-body text-sm font-medium text-ink mb-1.5">
              {lang === "en" ? "Enter 6-digit OTP" : "6 अंकों का OTP दर्ज करें"}
            </label>
            <input
              id="otp"
              type="text"
              inputMode="numeric"
              required
              pattern="[0-9]{6}"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 font-body text-sm text-ink tracking-widest focus:border-primary"
            />
          </div>
          {error && <p className="font-body text-sm text-danger">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-primary px-5 py-3 font-body text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-60"
          >
            {loading ? (lang === "en" ? "Verifying…" : "सत्यापित हो रहा है…") : lang === "en" ? "Verify & continue" : "सत्यापित करें"}
          </button>
          <button
            type="button"
            onClick={() => setStep("details")}
            className="font-body text-xs text-muted hover:text-primary"
          >
            {lang === "en" ? "Change details" : "विवरण बदलें"}
          </button>
        </form>
      )}
    </div>
  );
}
