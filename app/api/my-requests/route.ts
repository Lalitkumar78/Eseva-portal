import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { buildSteps } from "@/lib/status-steps";
import { services } from "@/lib/data";

export async function GET() {
  const mobile = getSession();

  if (!mobile) {
    return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  }

  try {
    const [applications, grievances] = await Promise.all([
      prisma.application.findMany({ where: { mobile }, orderBy: { createdAt: "desc" } }),
      prisma.grievance.findMany({ where: { mobile }, orderBy: { createdAt: "desc" } }),
    ]);

    const mappedApplications = applications.map((a) => {
      const service = services.find((s) => s.id === a.serviceId);
      return {
        id: a.trackingId,
        type: "application" as const,
        serviceName: service?.name ?? { en: a.serviceId, hi: a.serviceId },
        submittedOn: a.createdAt.toISOString().slice(0, 10),
        status: a.status,
        steps: buildSteps("application", a.status),
      };
    });

    const mappedGrievances = grievances.map((g) => ({
      id: g.trackingId,
      type: "grievance" as const,
      serviceName: { en: `${g.category} — ${g.ward}`, hi: `${g.category} — ${g.ward}` },
      submittedOn: g.createdAt.toISOString().slice(0, 10),
      status: g.status,
      steps: buildSteps("grievance", g.status),
    }));

    const requests = [...mappedApplications, ...mappedGrievances].sort(
      (a, b) => (a.submittedOn < b.submittedOn ? 1 : -1)
    );

    return NextResponse.json({ requests });
  } catch (err) {
    console.warn("Could not read from database — is DATABASE_URL set and `npm run db:push` run?", err);
    return NextResponse.json({ requests: [], dbError: true });
  }
}
