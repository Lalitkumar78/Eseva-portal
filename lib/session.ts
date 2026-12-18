import { cookies } from "next/headers";

const SESSION_COOKIE = "eseva_session";

export function setSession(mobile: string) {
  cookies().set(SESSION_COOKIE, mobile, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export function getSession(): string | null {
  return cookies().get(SESSION_COOKIE)?.value ?? null;
}

export function clearSession() {
  cookies().delete(SESSION_COOKIE);
}
