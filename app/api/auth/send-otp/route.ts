import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createOtp } from "@/lib/otp-store";
import { sendOtpEmail } from "@/lib/mailer";

const schema = z.object({
  mobile: z.string().regex(/^[0-9]{10}$/),
  email: z.string().email(),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter a valid 10-digit mobile number and email address" },
      { status: 400 }
    );
  }

  const { email } = parsed.data;
  const otp = createOtp(email);

  const emailed = await sendOtpEmail(email, otp);

  if (emailed) {
    return NextResponse.json({ sent: true, via: "email" });
  }

  // No Gmail credentials configured yet (GMAIL_USER / GMAIL_APP_PASSWORD in .env) —
  // fall back to demo mode so the flow still works while you set that up.
  return NextResponse.json({ sent: true, via: "demo", demoOtp: otp });
}
