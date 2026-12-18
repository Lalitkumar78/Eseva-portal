import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyOtp } from "@/lib/otp-store";
import { setSession } from "@/lib/session";

const schema = z.object({
  mobile: z.string().regex(/^[0-9]{10}$/),
  email: z.string().email(),
  otp: z.string().regex(/^[0-9]{6}$/),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid details" }, { status: 400 });
  }

  const ok = verifyOtp(parsed.data.email, parsed.data.otp);
  if (!ok) {
    return NextResponse.json({ error: "Incorrect or expired OTP" }, { status: 401 });
  }

  // Session is keyed by mobile number since that's what applications and
  // grievances are stored against — email is only used to deliver the OTP.
  setSession(parsed.data.mobile);
  return NextResponse.json({ success: true });
}
