// Demo-grade OTP store. Lives in memory, so it resets on server restart and
// won't work across multiple server instances. Swap for Redis (or similar)
// before deploying to production with more than one instance.

type OtpEntry = { otp: string; expiresAt: number };

const globalForOtp = globalThis as unknown as { otpStore?: Map<string, OtpEntry> };

const otpStore = globalForOtp.otpStore ?? new Map<string, OtpEntry>();
globalForOtp.otpStore = otpStore;

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes

export function createOtp(mobile: string): string {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore.set(mobile, { otp, expiresAt: Date.now() + OTP_TTL_MS });
  return otp;
}

export function verifyOtp(mobile: string, otp: string): boolean {
  const entry = otpStore.get(mobile);
  if (!entry) return false;
  if (Date.now() > entry.expiresAt) {
    otpStore.delete(mobile);
    return false;
  }
  const valid = entry.otp === otp;
  if (valid) otpStore.delete(mobile);
  return valid;
}
