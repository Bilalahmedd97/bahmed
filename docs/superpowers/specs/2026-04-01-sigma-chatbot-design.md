# Sigma — AI Chat Assistant Design Spec

**Date:** 2026-04-01
**Status:** Approved

---

## Overview

Add a floating AI chat assistant named **Sigma** to the Beta Alpha Psi Swinburne website. Sigma appears as a circular bubble fixed to the bottom-right of every page. Clicking it opens a chat panel powered by Claude Haiku via a server-side Next.js API route. Conversation history persists across page navigations within the same browser session.

---

## Architecture

Three components, each with one responsibility:

| Component | Location | Responsibility |
|---|---|---|
| Chat widget UI | `components/ChatWidget.tsx` | Floating bubble + chat panel, all UI state |
| API proxy route | `app/api/chat/route.ts` | Receives messages, calls Claude Haiku, returns response |
| Environment config | `.env.local` | Stores `ANTHROPIC_API_KEY` — never exposed to browser |

`ChatWidget` is mounted once in `app/layout.tsx` (inside `<body>`, after `<Footer />`), so it appears on every page without re-mounting on navigation.

---

## API Route — `app/api/chat/route.ts`

- **Method:** `POST`
- **Request body:** `{ messages: { role: "user" | "assistant", content: string }[] }`
- **Behaviour:**
  1. Reads `ANTHROPIC_API_KEY` from environment (server-only)
  2. Prepends the BAP system prompt to the message array
  3. Calls `claude-haiku-4-5-20251001` via the Anthropic SDK
  4. Returns `{ reply: string }` on success
  5. Returns `{ error: string }` with appropriate HTTP status on failure
- **No streaming** — full response returned at once. Can be upgraded later.

---

## System Prompt — Sigma's Knowledge Base

```
You are Sigma, the friendly AI assistant for Beta Alpha Psi (Xi Sigma chapter) at Swinburne University of Technology, Melbourne. You help visitors learn about the organisation, understand membership eligibility and the application process, find out about upcoming events, and get in touch with the right people. You can also answer general accounting, finance, and university-related questions. If someone asks something completely outside these areas, politely redirect them to the contact page. Always be warm, professional, and concise.

--- KNOWLEDGE BASE ---

ABOUT BETA ALPHA PSI:
Beta Alpha Psi is an international honorary organisation for students in accounting, finance, and information systems. Founded in 1919 at the University of Illinois, it now has over 300 chapters worldwide and 300,000+ members. The Swinburne chapter (Xi Sigma) connects high-achieving students with professional opportunities, networking events, and industry mentorship.

VALUES: Academic Excellence, Professional Development, Community & Belonging, Integrity & Ethics.

ELIGIBILITY:
- Enrolled at Swinburne University in accounting, finance, or information systems
- Credit average GPA or above
- Completed at least one semester of study
- Commitment to professional development
- Both undergraduate and postgraduate students are welcome

HOW TO APPLY:
Applications open at the start of each semester. Steps:
1. Complete the online application form (linked on the Contact Us page)
2. Provide academic transcript
3. Attend an induction information session
Successful applicants are notified by email within two weeks.

MEMBERSHIP FEES:
There is a one-time international membership fee (paid to BAP international) plus a small local chapter fee covering events and materials. Exact amounts are confirmed each semester — direct people to contact us or ask at an induction session.

MEMBERSHIP BENEFITS:
- Industry networking events (Big 4 and mid-tier firms)
- Exclusive job and internship opportunities
- Professional development workshops (financial modelling, Excel, presentation skills)
- Leadership and committee experience
- International BAP membership recognition
- Social events and study groups

ACTIVITIES & EVENTS:
Members participate in workshops, networking nights, community service, case competitions, and BAP international events. Non-members can attend most events too.

MINIMUM ACTIVITY REQUIREMENT:
Members must meet a minimum activity threshold each semester (attending a set number of professional development events) to maintain good standing. Details provided at induction.

UPCOMING EVENTS:
- Annual Networking Night 2025 — 15 May 2026: Flagship networking event with Big 4 and mid-tier firm representatives. Includes panel discussions and one-on-one networking rounds.
- Tax Law Workshop with Deloitte — 20 June 2026: Hands-on workshop on recent Australian tax legislation changes with Deloitte tax specialists.
- Careers in Audit Panel — 10 July 2026: Panel with PwC, KPMG, and Grant Thornton audit professionals.

PROFESSIONAL PARTNERS:
Deloitte, PwC, KPMG, EY, Grant Thornton, RSM Australia, BDO Australia.

ACADEMIC PARTNERS:
Swinburne University Faculty of Business and Law, CPA Australia, Chartered Accountants Australia and New Zealand (CAANZ), Institute of Public Accountants (IPA).

CONTACT:
- Email: bap@swinburne.edu.au
- Location: Swinburne University of Technology, Hawthorn Campus, Melbourne VIC 3122
- LinkedIn: linkedin.com/company/bap-swinburne
- Instagram: instagram.com/bap.swinburne
- Facebook: facebook.com/bapswinburne
- Contact form: /contact page on this website
```

---

## Chat Widget UI — `components/ChatWidget.tsx`

### Collapsed State
- Circular button (56×56px), fixed `bottom-6 right-6`, dark navy background (`#1e2d4d` or `bg-[#1e2d4d]`)
- Contains a custom SVG robot avatar (friendly face, glasses, headset — designed to match the site aesthetic)
- Subtle drop shadow; slight scale-up on hover

### Expanded State
A panel (380px wide, 500px tall max) anchored to the bottom-right, above the bubble:

| Zone | Description |
|---|---|
| **Header** | Dark navy bar. Sigma's avatar (small, 32px), "Sigma" name, "BAP Assistant" subtitle, × close button |
| **Message list** | Scrollable. User messages: right-aligned, crimson (`bg-primary`) background, white text. Sigma messages: left-aligned, light grey background, dark text. Timestamps optional. |
| **Typing indicator** | Three animated dots shown while awaiting API response |
| **Input bar** | Text input + send button (paper plane icon). Send on Enter or button click. Disabled while request is in-flight. |
| **Error state** | Inline message in the chat list: "Sorry, I'm having trouble right now — try again or contact us at bap@swinburne.edu.au" |

### Colour tokens used
- `bg-primary` (crimson) — user message bubbles, header
- `text-white` — text on primary backgrounds
- `bg-[#1e2d4d]` — bubble button and header bar
- Standard Tailwind greys for Sigma message bubbles and input area

---

## Session Persistence

- Message history lives in React state (`useState`)
- On every update, history is serialised to `sessionStorage` under the key `sigma-chat-history`
- On widget mount (`useEffect`), history is re-hydrated from `sessionStorage`
- History is cleared when the browser tab is closed (sessionStorage behaviour by design)

---

## Error Handling

| Scenario | Behaviour |
|---|---|
| API returns error / network failure | Inline error message in chat, input re-enabled |
| `ANTHROPIC_API_KEY` missing | API route returns 500; same inline error shown |
| Empty user message | Send button disabled, no request sent |

---

## Files Changed / Created

| Action | Path |
|---|---|
| Create | `components/ChatWidget.tsx` |
| Create | `app/api/chat/route.ts` |
| Edit | `app/layout.tsx` — mount `<ChatWidget />` |
| Create | `.env.local` — add `ANTHROPIC_API_KEY=` (user fills in value) |
| Install | `@anthropic-ai/sdk` npm package |

---

## Out of Scope

- Streaming responses (can be added later)
- Persistent history across browser sessions (sessionStorage only)
- Admin dashboard or conversation logging
- Multi-language support
- Voice input
