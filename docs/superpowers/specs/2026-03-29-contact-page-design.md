# Contact Page Design

**Date:** 2026-03-29
**Status:** Approved

## Overview

Add a `/contact` page — the final missing page in the BAP Swinburne website. It provides a general-purpose contact form and direct contact details (email + socials).

## Layout

Stacked single-column layout, consistent with all other pages:

1. **Hero** — crimson (`bg-primary`), "Contact Us" heading, subtitle "Get in touch with the chapter"
2. **Form section** — white background, centered, max-w-2xl
3. **Contact info strip** — `bg-gray-50`, three info cards side by side

## Form

- Fields: Full Name, Email Address, Message (textarea)
- All fields required via HTML `required` attribute — no custom validation library
- Submit button: "Send Message" styled as primary button
- On submit: form replaced by a thank-you card (checkmark, "Message sent!", brief note)
- No backend — client-side only

## Contact Info Strip

Three cards in a responsive grid (`sm:grid-cols-3`):

- **Email** — `bap@swinburne.edu.au` (mailto link)
- **LinkedIn** — link to chapter LinkedIn page
- **Instagram** — link to chapter Instagram page

Placeholder URLs used for social links (real URLs not yet known).

## Implementation

- `app/contact/page.tsx` — `'use client'` component, single file
- `useState<boolean>` to toggle submitted state
- No separate component file needed
- Follows existing page conventions (same hero pattern, same section padding, same font/colour tokens)

## What's also needed

- Commit existing uncommitted work: `app/events/page.tsx` + `components/EventCard.tsx`
- Add `.superpowers/` to `.gitignore`
