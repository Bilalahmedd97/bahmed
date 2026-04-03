# Contact Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Complete the BAP Swinburne website by committing the existing events work and building the Contact page.

**Architecture:** One `'use client'` page component at `app/contact/page.tsx`. Uses `useState<boolean>` to toggle between form view and thank-you view. No backend — form submission is client-side only. Follows the existing stacked-section pattern used by every other page in the codebase.

**Tech Stack:** Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript

---

## File Map

| Action | Path | Purpose |
|--------|------|---------|
| Modify | `.gitignore` | Add `.superpowers/` entry |
| Commit | `app/events/page.tsx` | Events page (already written, not committed) |
| Commit | `components/EventCard.tsx` | EventCard component (already written, not committed) |
| Create | `app/contact/page.tsx` | Contact page — hero, form with thank-you toggle, contact info strip |

---

### Task 1: Housekeeping — gitignore + commit events work

**Files:**
- Modify: `.gitignore`
- Stage & commit: `app/events/page.tsx`, `components/EventCard.tsx`

- [ ] **Step 1: Add `.superpowers/` to `.gitignore`**

Open `.gitignore` and add this block at the end:

```
# superpowers brainstorming sessions
.superpowers/
```

- [ ] **Step 2: Commit the gitignore change**

```bash
git add .gitignore
git commit -m "chore: ignore .superpowers/ directory"
```

- [ ] **Step 3: Commit the events page and EventCard component**

```bash
git add app/events/page.tsx components/EventCard.tsx
git commit -m "feat: add Events page and EventCard component"
```

---

### Task 2: Build the Contact page

**Files:**
- Create: `app/contact/page.tsx`

- [ ] **Step 1: Create `app/contact/page.tsx`**

```tsx
'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="flex items-center justify-center bg-primary min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center text-white">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-3">
            Contact Us
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-white/90">
            Get in touch with the chapter
          </p>
        </div>
      </section>

      {/* Form section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-6">✅</div>
              <h2 className="text-3xl font-bold text-foreground mb-3">Message sent!</h2>
              <p className="text-lg text-gray-600">
                Thanks for reaching out. We&apos;ll get back to you soon.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-bold text-foreground mb-8">Send us a message</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Jane Smith"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="jane@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>

                <button
                  type="submit"
                  className="self-start bg-primary text-white font-semibold px-8 py-3 rounded-md hover:bg-primary/90 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </>
          )}
        </div>
      </section>

      {/* Contact info strip */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Other ways to reach us</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <a
              href="mailto:bap@swinburne.edu.au"
              className="flex flex-col items-center text-center bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <span className="text-3xl mb-3">📧</span>
              <h3 className="font-semibold text-foreground mb-1">Email</h3>
              <p className="text-sm text-primary">bap@swinburne.edu.au</p>
            </a>

            <a
              href="https://linkedin.com/company/bap-swinburne"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center text-center bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <span className="text-3xl mb-3">🔗</span>
              <h3 className="font-semibold text-foreground mb-1">LinkedIn</h3>
              <p className="text-sm text-primary">Follow our chapter</p>
            </a>

            <a
              href="https://instagram.com/bap.swinburne"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center text-center bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <span className="text-3xl mb-3">📷</span>
              <h3 className="font-semibold text-foreground mb-1">Instagram</h3>
              <p className="text-sm text-primary">@bap.swinburne</p>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify the build passes**

```bash
npm run build
```

Expected: build completes with no TypeScript errors. You should see `/contact` listed in the route output.

- [ ] **Step 3: Commit**

```bash
git add app/contact/page.tsx
git commit -m "feat: add Contact page with form and contact info"
```
