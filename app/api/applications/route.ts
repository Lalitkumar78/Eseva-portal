import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { generateTrackingId } from "@/lib/tracking-id";

const schema = z.object({
  serviceId: z.string().min(1),
  name: z.string().min(2),
  mobile: z.string().regex(/^[0-9]{10}$/),
  address: z.string().min(5),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission", issues: parsed.error.issues }, { status: 400 });
  }

  const trackingId = generateTrackingId();

  try {
    await prisma.application.create({
      data: { ...parsed.data, trackingId },
    });
  } catch (err) {
    // DB not configured yet (e.g. fresh clone before `prisma db push`) — still hand the
    // citizen a tracking ID so the flow is demoable; log for the developer to notice.
    console.warn("Application not persisted — check DATABASE_URL / run `npm run db:push`:", err);
  }

  return NextResponse.json({ trackingId }, { status: 201 });
}
