# eSeva Portal — Unified Citizen Services Platform

A full-stack Next.js (App Router) scaffold for a GIGW-compliant, WCAG 2.1 AA, multi-lingual
government services portal — covering certificates, welfare schemes, licenses, and grievance
redressal with real-time status tracking.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router), TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL via Prisma ORM |
| Validation | Zod |
| Icons | lucide-react |
| i18n | Custom lightweight EN/HI context (see `lib/language-context.tsx`) |

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Copy env file and set your Postgres connection string
cp .env.example .env

# 3. Push the Prisma schema to your database
npm run db:push

# 4. Run the dev server
npm run dev
```

Visit `http://localhost:3000`.

> The app works even without a database connected — form submissions still return a
> tracking ID so you can demo the full flow — but nothing is persisted until
> `DATABASE_URL` is set and `npm run db:push` has run. Check your terminal for a warning
> if that happens.

## Project structure

```
app/
  page.tsx                 → Home hub (hero, journey path, services preview)
  schemes/page.tsx          → Searchable service/scheme catalog
  apply/[serviceId]/page.tsx → Dynamic application form per service
  grievance/page.tsx        → Grievance submission form
  login/page.tsx             → Mobile + OTP login (demo: OTP shown on screen)
  dashboard/page.tsx        → Logged-in citizen's real-time request tracker
  api/
    schemes/route.ts        → GET service catalog
    applications/route.ts   → POST new application (Zod-validated)
    grievances/route.ts     → POST new grievance (Zod-validated)
    my-requests/route.ts    → GET all requests for the logged-in citizen's mobile
    auth/send-otp/route.ts  → POST — generate OTP (demo: returned in response)
    auth/verify-otp/route.ts → POST — verify OTP, set session cookie
    auth/me/route.ts        → GET — current logged-in mobile, or null
    auth/logout/route.ts    → POST — clear session cookie
components/
  Header.tsx / Footer.tsx   → Site chrome, language switcher
  JourneyPath.tsx           → Signature stepper visualizing the citizen's request journey
  ServiceCard.tsx           → Catalog card
  StatusBadge.tsx           → Status pill for tracked requests
lib/
  language-context.tsx      → EN/HI dictionary + provider (persists choice in localStorage)
  data.ts                   → Mock service catalog + tracked requests (swap for DB queries)
  prisma.ts                 → Prisma client singleton
  tracking-id.ts            → Tracking ID generator
prisma/
  schema.prisma             → Application & Grievance models
```

## Design decisions

- **Journey Path** (homepage, mid-section): a signature stepper motif that makes the
  core promise — "you can see every step of your request" — visible before a citizen
  even logs in.
- **Color system**: deep governance navy (`primary`) for trust, a muted teal (`accent`)
  for progress/success states, and a restrained gold (`gold`) borrowed from official
  seals — used only for tracking IDs and small highlights, never as a dominant color.
- **Typography**: Fraunces (display) for headings gives the portal gravitas without
  looking like a generic SaaS product; Inter for body text; Noto Sans Devanagari loads
  automatically when Hindi is selected.
- **Accessibility**: visible focus rings site-wide, a skip-to-content link, semantic
  `<label>`/`<fieldset>` form structure, `aria-live` on filtered search results, and
  `prefers-reduced-motion` support in `globals.css`.

## Login & status tracking

Citizens log in with mobile number + email at `/login`:

1. Enter mobile number (used to match their applications/grievances) and email
   (used to receive the OTP) → an OTP is generated.
2. **Email delivery (free, via Gmail)**: if `GMAIL_USER` and `GMAIL_APP_PASSWORD`
   are set in `.env`, the OTP is emailed using Gmail's free SMTP relay
   (`lib/mailer.ts`, via `nodemailer`). No paid SMS gateway required. Setup steps
   are in `.env.example`.
3. **Fallback demo mode**: if those env vars aren't set yet, the OTP is returned
   directly in the API response and shown on screen, so the flow still works
   while you set up Gmail.
4. On successful verification, an `httpOnly` cookie (`eseva_session`) stores the
   mobile number for 7 days. This is intentionally simple for a prototype — before
   production, swap this for a signed/encrypted session (e.g. `iron-session`,
   `next-auth`, or a JWT) so the cookie can't be tampered with.
5. `/dashboard` reads that cookie, calls `/api/my-requests`, and shows every
   `Application` and `Grievance` row in the database whose `mobile` matches —
   with a step-by-step progress view derived from each row's `status` field.

Since there's no admin panel yet, every new submission stays at `status: "submitted"`
— the natural next step is an admin view that lets staff move a request through
`under_review → approved/resolved`, which will then reflect immediately on the
citizen's dashboard.

**Note on Gmail SMTP**: it's free and fine for a prototype/small deployment, but
Gmail rate-limits sending (roughly 500 emails/day on a normal account) and isn't
meant for production-scale transactional email. For a real launch, a dedicated
provider (Resend, SES, SendGrid — all have free tiers) is more reliable, but
Gmail is the right choice to get started without any cost or approval process.

## Extending this scaffold

- **Auth**: wire NextAuth.js with OTP or DigiLocker for citizen login; gate `/dashboard`
  behind a session and filter `trackedRequests` by citizen ID instead of mock data.
- **File uploads**: connect the document upload block in `apply/[serviceId]/page.tsx`
  to S3-compatible storage (presigned URLs via an API route).
- **Notifications**: add an SMS/WhatsApp webhook triggered from the `applications` and
  `grievances` API routes on status change.
- **Admin panel**: a `/admin` route group for staff to update `Application.status` /
  `Grievance.status`, protected by a role check.
- **More languages**: add entries to the `dict` object in `lib/language-context.tsx` —
  no other code changes needed.

## Deployment notes

- Any Node.js host works (Vercel, or self-hosted on NIC Cloud / MeghRaj for GIGW
  compliance requirements).
- Set `DATABASE_URL` as an environment variable on your host.
- Run `npx prisma generate` as part of your build step if your host doesn't do it
  automatically (`postinstall` script can be added to `package.json` if needed).
