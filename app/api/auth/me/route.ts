import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function GET() {
  const mobile = getSession();
  return NextResponse.json({ mobile });
}
