# Student data: privacy and access

How the platform protects student data on admin screens, and what still needs a human decision
before the Nalanda pilot. Engineering notes only. **This is not legal advice and contains no legal text.**

## ⚠ Needs legal review before launch

- **Children's data and guardian consent (India).** Many students are minors (Grade 5 and up).
  India's Digital Personal Data Protection Act, 2023 (DPDP Act) and its rules treat children's
  data differently from adults' data. Guardian consent, age checks, limits on tracking or
  profiling, and data retention all need review by a qualified lawyer before real student data is
  collected at scale. Nothing in this codebase currently records guardian consent.
  - TODO (legal): confirm what consent is needed, from whom, and how it must be recorded.
  - TODO (legal): confirm whether the per-student diagnostics, "likely reason" explanations and
    timing data (Parts C and E) count as tracking or profiling of children under the Act.
  - TODO (legal): decide retention periods for attempts, timing data and the audit log
    (the audit log is currently kept forever, by decision; see below).
  - TODO (legal/product): the school data-sharing agreement for the pilot.
- **Funders and schools** should see demo mode only (see below) until the above is settled.

## ⚠ Open security issue (not fixed, by decision)

`POST /api/reset-password/set-new-password` sets a new password for **any** account, admins
included, given only its email address. Nothing proves the person owns that address. This allows
account takeover. It was left unchanged for now; it should be replaced with an emailed one-time
token (or admin-assisted resets) **before real student data is collected**. The code is marked in
`Server/router/auth.js`.

## What is in place

| Rule | Where |
|---|---|
| Every `/api/admin/*` route requires a session (401) and an admin or demo role (403). Enforced on the server, not just by hidden links. | `Server/routes.js`, `middleware/staff.js` |
| Student endpoints (`/math/scores`, `/exams/scores`, `/vocabscores`, …) always use the logged-in student. An `email` in the query or body is ignored. | `router/math.js`, `exams.js`, `auth.js` |
| Students are identified by an opaque random UUID (`publicId`) in every admin URL, link and API path. No email appears in any URL. | `model/userSchema.js`, `utils/privacy.js` |
| Admin API responses carry only `emailMasked` (e.g. `ch*******@gmail.com`). The number of stars is fixed, so the mask does not reveal the address length. | `utils/privacy.js` `maskEmail` |
| Full email: only via `POST /api/admin/students/:id/reveal-email`. Any admin may use it, and every use is audit-logged. If the log entry can't be written, the email is not returned. Printouts always show the masked form. | `router/admin.js`, `MaskedEmail.jsx`, `admin.css` (print) |
| Audit log: who (admin's internal ID and role), which student (`publicId`), what (`view_student`, `reveal_email`, `view_student_list`), when, and whether demo data was served. **No IP address or user agent. Kept indefinitely** (decision, pending legal review of retention). Admins can read it at `GET /api/admin/audit-log`. | `model/AuditLog.js`, `utils/audit.js` |
| `Referrer-Policy: no-referrer` and `Cache-Control: private, no-store` on admin API responses and `/admin` pages; the page itself sets `<meta name="referrer" content="no-referrer">` while an admin screen is open. Site-wide default is `strict-origin-when-cross-origin`. | `routes.js`, `vercel.json`, `RequireAdmin.jsx`, `index.html` |
| Server logs no longer contain emails, names or user objects. | `router/*.js`, `middleware/authenticate.js` |

## Demo mode (fictional students)

Two ways in, by decision:

1. **Demo account.** Give a login the `demo` role (`node scripts/setAdminRole.js <email> demo`).
   The server *always* serves fictional students to it, whatever URL or header is sent. It is
   read-only (no notifications, no audit-log access). Use this for funders and visiting schools.
2. **Admin switch.** A real admin can turn on "Demo mode" in the bar at the top of admin pages.
   It lasts for that browser tab only. Use this when presenting live.

The fictional students are generated from a fixed seed against the real question bank, so they
look realistic (including unfinished attempts and very fast answering), but none of them is a real
person. Their IDs end in `de3000000NNN` and their names end in "(demo)". Source:
`Server/demo/demoData.js`.

## Deploy checklist for these changes

1. Deploy the server, then run `node scripts/backfillPublicIds.js` once (prints counts only).
   Accounts without a `publicId` also get one the first time they show up in an admin list.
2. Old admin URLs with `?email=` may still be in browser history and in Vercel request logs from
   before this change. Consider shortening log retention or purging old logs in the Vercel dashboard.
3. Create a demo account for the pilot presentations.
