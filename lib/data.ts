export type Service = {
  id: string;
  category: "certificate" | "scheme" | "grievance" | "license";
  name: { en: string; hi: string };
  description: { en: string; hi: string };
  avgDays: number;
  documentsRequired: number;
  department: { en: string; hi: string };
};

export const services: Service[] = [
  {
    id: "birth-certificate",
    category: "certificate",
    name: { en: "Birth Certificate", hi: "जन्म प्रमाण पत्र" },
    description: {
      en: "Apply for or download a certified copy of a birth registration.",
      hi: "जन्म पंजीकरण की प्रमाणित प्रति के लिए आवेदन करें या डाउनलोड करें।",
    },
    avgDays: 7,
    documentsRequired: 3,
    department: { en: "Municipal Records", hi: "नगरपालिका अभिलेख" },
  },
  {
    id: "income-certificate",
    category: "certificate",
    name: { en: "Income Certificate", hi: "आय प्रमाण पत्र" },
    description: {
      en: "Official proof of annual household income for scheme eligibility.",
      hi: "योजना पात्रता के लिए वार्षिक पारिवारिक आय का आधिकारिक प्रमाण।",
    },
    avgDays: 10,
    documentsRequired: 4,
    department: { en: "Revenue Department", hi: "राजस्व विभाग" },
  },
  {
    id: "old-age-pension",
    category: "scheme",
    name: { en: "Old Age Pension Scheme", hi: "वृद्धावस्था पेंशन योजना" },
    description: {
      en: "Monthly financial assistance for citizens above 60 years.",
      hi: "60 वर्ष से अधिक आयु के नागरिकों के लिए मासिक वित्तीय सहायता।",
    },
    avgDays: 21,
    documentsRequired: 5,
    department: { en: "Social Welfare", hi: "समाज कल्याण" },
  },
  {
    id: "trade-license",
    category: "license",
    name: { en: "Trade License", hi: "व्यापार लाइसेंस" },
    description: {
      en: "Register or renew a license to operate a business within municipal limits.",
      hi: "नगरपालिका सीमा में व्यवसाय संचालित करने हेतु लाइसेंस पंजीकरण या नवीनीकरण।",
    },
    avgDays: 14,
    documentsRequired: 6,
    department: { en: "Trade & Commerce", hi: "व्यापार एवं वाणिज्य" },
  },
  {
    id: "disability-certificate",
    category: "certificate",
    name: { en: "Disability Certificate (UDID)", hi: "दिव्यांगता प्रमाण पत्र (UDID)" },
    description: {
      en: "Unique Disability ID for access to reserved benefits and services.",
      hi: "आरक्षित लाभ और सेवाओं तक पहुंच के लिए विशिष्ट दिव्यांगता पहचान पत्र।",
    },
    avgDays: 15,
    documentsRequired: 3,
    department: { en: "Health Department", hi: "स्वास्थ्य विभाग" },
  },
  {
    id: "water-connection",
    category: "scheme",
    name: { en: "New Water Connection", hi: "नया जल कनेक्शन" },
    description: {
      en: "Apply for a new domestic water supply connection.",
      hi: "नए घरेलू जल आपूर्ति कनेक्शन के लिए आवेदन करें।",
    },
    avgDays: 12,
    documentsRequired: 4,
    department: { en: "Water Works", hi: "जल कार्य विभाग" },
  },
];

export type TrackedRequest = {
  id: string;
  type: "application" | "grievance";
  serviceName: { en: string; hi: string };
  submittedOn: string;
  status: "submitted" | "under_review" | "approved" | "rejected" | "resolved";
  steps: { label: { en: string; hi: string }; done: boolean; date?: string }[];
};

export const trackedRequests: TrackedRequest[] = [
  {
    id: "ESP-2026-004821",
    type: "application",
    serviceName: { en: "Income Certificate", hi: "आय प्रमाण पत्र" },
    submittedOn: "2026-07-02",
    status: "under_review",
    steps: [
      { label: { en: "Submitted", hi: "जमा किया गया" }, done: true, date: "2 Jul 2026" },
      { label: { en: "Document verification", hi: "दस्तावेज़ सत्यापन" }, done: true, date: "5 Jul 2026" },
      { label: { en: "Officer review", hi: "अधिकारी समीक्षा" }, done: false },
      { label: { en: "Certificate issued", hi: "प्रमाण पत्र जारी" }, done: false },
    ],
  },
  {
    id: "ESP-2026-004795",
    type: "grievance",
    serviceName: { en: "Streetlight not working — Ward 9", hi: "स्ट्रीटलाइट खराब — वार्ड 9" },
    submittedOn: "2026-06-28",
    status: "resolved",
    steps: [
      { label: { en: "Submitted", hi: "जमा किया गया" }, done: true, date: "28 Jun 2026" },
      { label: { en: "Assigned to department", hi: "विभाग को सौंपा गया" }, done: true, date: "29 Jun 2026" },
      { label: { en: "Field visit", hi: "फील्ड विज़िट" }, done: true, date: "3 Jul 2026" },
      { label: { en: "Resolved", hi: "समाधान हो गया" }, done: true, date: "4 Jul 2026" },
    ],
  },
];
