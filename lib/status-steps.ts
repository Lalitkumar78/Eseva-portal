type Lang = "en" | "hi";
type StepLabel = { en: string; hi: string };

const APPLICATION_STAGES: StepLabel[] = [
  { en: "Submitted", hi: "जमा किया गया" },
  { en: "Document verification", hi: "दस्तावेज़ सत्यापन" },
  { en: "Officer review", hi: "अधिकारी समीक्षा" },
  { en: "Certificate issued", hi: "प्रमाण पत्र जारी" },
];

const GRIEVANCE_STAGES: StepLabel[] = [
  { en: "Submitted", hi: "जमा किया गया" },
  { en: "Assigned to department", hi: "विभाग को सौंपा गया" },
  { en: "Field visit", hi: "फील्ड विज़िट" },
  { en: "Resolved", hi: "समाधान हो गया" },
];

// Maps a stored status to how many stages are complete (0-4).
const STATUS_PROGRESS: Record<string, number> = {
  submitted: 1,
  under_review: 2,
  approved: 4,
  resolved: 4,
  rejected: 2,
};

export function buildSteps(kind: "application" | "grievance", status: string) {
  const stages = kind === "application" ? APPLICATION_STAGES : GRIEVANCE_STAGES;
  const completed = STATUS_PROGRESS[status] ?? 1;
  return stages.map((label, i) => ({ label, done: i < completed }));
}
