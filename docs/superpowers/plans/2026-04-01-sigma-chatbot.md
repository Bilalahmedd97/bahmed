# Sigma Chatbot Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a floating AI chat assistant named Sigma to every page of the BAP Swinburne website, backed by Claude Haiku via a server-side Next.js API route.

**Architecture:** A `ChatWidget` client component mounts once in `app/layout.tsx` and renders a fixed bottom-right bubble + chat panel. All Claude API calls go through `app/api/chat/route.ts` (server-side), keeping the API key out of the browser. Session history is stored in React state and mirrored to `sessionStorage`.

**Tech Stack:** Next.js 16.2.1 (App Router), React 19, TypeScript, Tailwind CSS 4, `@anthropic-ai/sdk`

---

## File Map

| Action | Path | Responsibility |
|---|---|---|
| Install | `@anthropic-ai/sdk` | Anthropic client library |
| Create | `.env.local` | `ANTHROPIC_API_KEY` environment variable |
| Create | `app/api/chat/route.ts` | POST handler — receives messages, calls Claude, returns reply |
| Create | `components/ChatWidget.tsx` | Floating bubble + chat panel UI, session persistence |
| Modify | `app/layout.tsx` | Mount `<ChatWidget />` once for all pages |

---

## Task 1: Install the Anthropic SDK and configure the API key

**Files:**
- Modify: `package.json` (via npm install)
- Create: `.env.local`

- [ ] **Step 1: Install the Anthropic SDK**

Run from the project root (`D:\Beta Alpha Psi`):
```bash
npm install @anthropic-ai/sdk
```
Expected output: a line like `added 1 package` and no errors.

- [ ] **Step 2: Create `.env.local` with a placeholder API key**

Create the file `.env.local` in the project root with this content:
```
ANTHROPIC_API_KEY=your-api-key-here
```
> **Note for the human:** Replace `your-api-key-here` with your real Anthropic API key from https://console.anthropic.com. This file is already in `.gitignore` — it will never be committed.

- [ ] **Step 3: Verify the SDK installed**

```bash
node -e "require('@anthropic-ai/sdk'); console.log('SDK OK')"
```
Expected: `SDK OK`

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json
git commit -m "feat: install @anthropic-ai/sdk for Sigma chatbot"
```
Do NOT commit `.env.local`.

---

## Task 2: Create the API route

**Files:**
- Create: `app/api/chat/route.ts`

This route receives conversation history from the browser, prepends the BAP system prompt, calls Claude Haiku, and returns Sigma's reply. The API key never leaves the server.

- [ ] **Step 1: Create the directory and file**

Create `app/api/chat/route.ts` with the following content:

```typescript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const SYSTEM_PROMPT = `You are Sigma, the friendly AI assistant for Beta Alpha Psi (Xi Sigma chapter) at Swinburne University of Technology, Melbourne. You help visitors learn about the organisation, understand membership eligibility and the application process, find out about upcoming events, and get in touch with the right people. You can also answer general accounting, finance, and university-related questions. If someone asks something completely outside these areas, politely redirect them to the contact page. Always be warm, professional, and concise.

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
- Contact form: /contact page on this website`;

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const messages: Message[] = body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json({ error: 'messages array is required' }, { status: 400 });
    }

    const response = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    });

    const reply = response.content[0].type === 'text' ? response.content[0].text : '';

    return Response.json({ reply });
  } catch (error) {
    console.error('[/api/chat]', error);
    return Response.json({ error: 'Failed to get response from Sigma' }, { status: 500 });
  }
}
```

- [ ] **Step 2: Start the dev server and manually verify the route**

```bash
npm run dev
```

Then in a second terminal:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"What is Beta Alpha Psi?"}]}'
```
Expected: a JSON response like `{"reply":"Beta Alpha Psi is an international honorary organisation..."}`.

If you get `{"error":"..."}`, check that `.env.local` has a valid `ANTHROPIC_API_KEY`.

- [ ] **Step 3: Commit**

```bash
git add app/api/chat/route.ts
git commit -m "feat: add /api/chat route for Sigma chatbot"
```

---

## Task 3: Build the ChatWidget component

**Files:**
- Create: `components/ChatWidget.tsx`

This is a `'use client'` component. It manages open/closed state, message history, loading state, and sessionStorage persistence. It renders the floating bubble and the chat panel.

- [ ] **Step 1: Create `components/ChatWidget.tsx`**

```typescript
'use client';

import { useState, useEffect, useRef, KeyboardEvent } from 'react';

type Message = {
  role: 'user' | 'assistant' | 'error';
  content: string;
};

const STORAGE_KEY = 'sigma-chat-history';

// Sigma SVG avatar — friendly robot face with glasses and headset
function SigmaAvatar({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Head */}
      <rect x="14" y="16" width="36" height="30" rx="10" fill="#DBEAFE" />
      {/* Left eye with glasses */}
      <rect x="18" y="24" width="11" height="9" rx="3" fill="white" stroke="#3B82F6" strokeWidth="2" />
      <circle cx="23" cy="28" r="3" fill="#1E3A5F" />
      {/* Right eye with glasses */}
      <rect x="35" y="24" width="11" height="9" rx="3" fill="white" stroke="#3B82F6" strokeWidth="2" />
      <circle cx="40" cy="28" r="3" fill="#1E3A5F" />
      {/* Glasses bridge */}
      <line x1="29" y1="28" x2="35" y2="28" stroke="#3B82F6" strokeWidth="2" />
      {/* Smile */}
      <path d="M24 38 Q32 44 40 38" stroke="#1E3A5F" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Headset left */}
      <path d="M14 28 Q10 28 10 34 Q10 40 14 40" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Headset right */}
      <path d="M50 28 Q54 28 54 34 Q54 40 50 40" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Antenna */}
      <line x1="32" y1="16" x2="32" y2="10" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="8" r="3" fill="#3B82F6" />
    </svg>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-3 py-2 bg-gray-100 rounded-2xl rounded-bl-sm w-fit">
      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
    </div>
  );
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Rehydrate history from sessionStorage on mount
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        setMessages(JSON.parse(stored));
      }
    } catch {
      // sessionStorage unavailable — proceed with empty history
    }
  }, []);

  // Persist history to sessionStorage on every update
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // sessionStorage unavailable — silent fail
    }
  }, [messages]);

  // Scroll to bottom when messages change or panel opens
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  async function sendMessage() {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { role: 'user', content: trimmed };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages
            .filter((m) => m.role !== 'error')
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'error',
            content:
              "Sorry, I'm having trouble right now — try again or contact us at bap@swinburne.edu.au",
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'error',
          content:
            "Sorry, I'm having trouble right now — try again or contact us at bap@swinburne.edu.au",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {/* Chat panel */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-6 w-[380px] max-h-[500px] flex flex-col rounded-2xl shadow-2xl overflow-hidden z-50 border border-gray-200"
          style={{ fontFamily: 'var(--font-geist-sans, sans-serif)' }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-[#1e2d4d]">
            <div className="flex-shrink-0">
              <SigmaAvatar size={36} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-sm leading-tight">Sigma</p>
              <p className="text-blue-200 text-xs">BAP Assistant</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white transition-colors text-xl leading-none flex-shrink-0"
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          {/* Message list */}
          <div className="flex-1 overflow-y-auto px-4 py-4 bg-white space-y-3 min-h-0">
            {messages.length === 0 && (
              <p className="text-center text-gray-400 text-sm mt-8">
                Hi! I&apos;m Sigma, your BAP assistant. Ask me anything about Beta Alpha Psi, membership, events, or accounting and finance.
              </p>
            )}

            {messages.map((msg, i) => {
              if (msg.role === 'user') {
                return (
                  <div key={i} className="flex justify-end">
                    <div className="bg-primary text-white text-sm px-4 py-2 rounded-2xl rounded-br-sm max-w-[80%] leading-relaxed">
                      {msg.content}
                    </div>
                  </div>
                );
              }
              if (msg.role === 'error') {
                return (
                  <div key={i} className="flex justify-start">
                    <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-2 rounded-2xl rounded-bl-sm max-w-[80%] leading-relaxed">
                      {msg.content}
                    </div>
                  </div>
                );
              }
              return (
                <div key={i} className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 text-sm px-4 py-2 rounded-2xl rounded-bl-sm max-w-[80%] leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <TypingIndicator />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input bar */}
          <div className="flex items-center gap-2 px-3 py-3 bg-white border-t border-gray-100">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Sigma anything…"
              disabled={isLoading}
              className="flex-1 text-sm border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary disabled:opacity-50 bg-gray-50"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="flex-shrink-0 w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {/* Paper plane icon */}
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 translate-x-px -translate-y-px">
                <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Floating bubble button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Sigma chat' : 'Open Sigma chat'}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#1e2d4d] shadow-lg flex items-center justify-center hover:scale-110 transition-transform z-50"
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
            <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
          </svg>
        ) : (
          <SigmaAvatar size={36} />
        )}
      </button>
    </>
  );
}
```

- [ ] **Step 2: Verify the component compiles**

With the dev server running (`npm run dev`), open `http://localhost:3000` in your browser. The floating navy bubble should appear in the bottom-right corner. There should be no red compilation errors in the terminal.

- [ ] **Step 3: Commit**

```bash
git add components/ChatWidget.tsx
git commit -m "feat: add ChatWidget component with Sigma avatar and chat panel"
```

---

## Task 4: Mount ChatWidget in the root layout

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Add the ChatWidget import and mount it in `app/layout.tsx`**

Open `app/layout.tsx`. It currently ends like this:

```typescript
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
```

Change it to:

```typescript
import ChatWidget from "@/components/ChatWidget";

// ... (keep all existing imports and metadata)

      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
```

The full updated file should look like:

```typescript
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Beta Alpha Psi — Swinburne University",
  description:
    "Beta Alpha Psi honorary accounting and finance organisation, Swinburne University chapter",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Verify end-to-end in the browser**

With the dev server running:

1. Open `http://localhost:3000` — the navy Sigma bubble appears bottom-right
2. Click the bubble — the chat panel opens
3. Type "What is Beta Alpha Psi?" and press Enter
4. Sigma replies with information about BAP (requires a valid `ANTHROPIC_API_KEY` in `.env.local`)
5. Navigate to `http://localhost:3000/about` — the bubble is still there and history is preserved
6. Navigate back to `http://localhost:3000/faq` — history still intact

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: mount Sigma ChatWidget in root layout"
```

---

## Self-Review Checklist

- [x] **Task 1** covers SDK install + `.env.local` setup
- [x] **Task 2** covers the API route with full system prompt, correct Claude model ID (`claude-haiku-4-5-20251001`), error handling for bad requests and missing API key
- [x] **Task 3** covers the full `ChatWidget` — bubble, panel, header, messages, typing indicator, input bar, error state, sessionStorage persistence, empty state, scroll-to-bottom
- [x] **Task 4** covers mounting in `app/layout.tsx` with full file shown (no partial diffs)
- [x] No TBDs or placeholders anywhere
- [x] `Message` type defined in Task 3 uses `role: 'user' | 'assistant' | 'error'`; API route uses `role: 'user' | 'assistant'` — error messages are filtered out before sending to the API (`m.role !== 'error'`) — consistent
- [x] All file paths are exact and match the spec
