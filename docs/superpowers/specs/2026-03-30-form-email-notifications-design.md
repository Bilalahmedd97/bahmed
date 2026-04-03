# BAP Xi Sigma — Form Submission Email Notifications

**Date:** 2026-03-30
**Status:** Approved

## Overview

When a student submits the Beta Alpha Psi (Xi Sigma) membership application via Google Forms, a Google Apps Script triggers automatically and sends 4 emails:

1. An acknowledgment to the applicant
2. A notification to the BAP President
3. A notification to Supervisor Subash Sabhayawansa
4. A notification to Supervisor Dimitrios Salampasis

All emails are sent from `bap.xisigma@gmail.com` via `MailApp.sendEmail()`. The script is attached directly to the Google Form and triggered by an `onFormSubmit` event.

## Source Form

- **Platform:** Google Forms
- **URL:** https://docs.google.com/forms/d/19Xs14AzixOjNXVllI-qZwBYIo6ltxZqNcozwncb2ZJ0/edit
- **Owner account:** bap.xisigma@gmail.com

## Form Fields (in order)

| # | Field | Required |
|---|---|---|
| 1 | Given Name | Yes |
| 2 | Family Name | Yes |
| 3 | Student ID | Yes |
| 4 | Swinburne Student Email Address | Yes |
| 5 | Alternative Email Address | No |
| 6 | Mobile Number | No |
| 7 | Domestic or International student | Yes |
| 8 | Undergraduate or Postgraduate | Yes |
| 9 | Degree at Swinburne | Yes |
| 10 | Major(s) | Yes |
| 11 | Commencement semester | Yes |
| 12 | Expected completion semester | Yes |
| 13 | Industry placement (Yes/No) | Yes |
| 14 | Placement semesters (if yes) | No |
| 15 | Current GPA (4.0 scale) | Yes |
| 16 | Why join BAP | Yes |
| 17 | Leadership example | Yes |
| 18 | Career aspirations | Yes |
| 19 | Core values and principles | Yes |
| 20 | Work experience | No |
| 21 | Extra-curricular activities | No |
| 22 | Relevant achievements | No |
| 23 | Resume upload (PDF) | No |

## Email Specifications

### Email 1 — Applicant Acknowledgment

- **From:** bap.xisigma@gmail.com
- **To:** Field 4 (Swinburne email) + Field 5 (alt email, if provided)
- **Subject:** Application Received – Beta Alpha Psi Xi Sigma
- **Body:**

```
Dear [Given Name],

Thank you for submitting your application to Beta Alpha Psi Xi Sigma.

We are delighted to receive your application and truly appreciate your interest in becoming part of BAP. Beta Alpha Psi offers a wide range of valuable opportunities, including professional development, industry engagement, networking, and leadership experiences.

Your application has been received successfully and is currently under review. We will be in touch with you regarding the outcome in due course.

If you have any questions in the meantime, please feel free to contact us at 103524192@student.swin.edu.au.

Kind regards,
Beta Alpha Psi Xi Sigma
Swinburne University of Technology
```

> **Note:** Signature to be updated with final version when provided.

---

### Email 2 — President Notification

- **From:** bap.xisigma@gmail.com
- **To:** 103524192@student.swin.edu.au
- **Subject:** New BAP Xi Sigma Membership Application – [Given Name] [Family Name]
- **Body:**

```
Dear President,

This is to inform you that a new member application has been submitted for Beta Alpha Psi Xi Sigma.

The application has been received successfully and is now ready for review. I would appreciate it if you could please assess the application at your earliest convenience and provide your recommendation or decision accordingly.

Please let me know if any additional information is required to support the review process.

Kind regards,
Beta Alpha Psi Xi Sigma
```

---

### Email 3 — Supervisor Notification (Subash Sabhayawansa)

- **From:** bap.xisigma@gmail.com
- **To:** sabhayawansa@swin.edu.au
- **Subject:** New BAP Xi Sigma Membership Application – [Given Name] [Family Name]
- **Body:**

```
Dear Subash,

This is to inform you that a new member application has been submitted for Beta Alpha Psi Xi Sigma.

The application has been received successfully and is now ready for review. I would appreciate it if you could please assess the application at your earliest convenience and provide your recommendation or decision accordingly.

Please let me know if any additional information is required to support the review process.

Kind regards,
Beta Alpha Psi Xi Sigma
```

---

### Email 4 — Supervisor Notification (Dimitrios Salampasis)

- **From:** bap.xisigma@gmail.com
- **To:** dsalampasis@swin.edu.au
- **Subject:** New BAP Xi Sigma Membership Application – [Given Name] [Family Name]
- **Body:**

```
Dear Dimitrios,

This is to inform you that a new member application has been submitted for Beta Alpha Psi Xi Sigma.

The application has been received successfully and is now ready for review. I would appreciate it if you could please assess the application at your earliest convenience and provide your recommendation or decision accordingly.

Please let me know if any additional information is required to support the review process.

Kind regards,
Beta Alpha Psi Xi Sigma
```

---

## Implementation Notes

- Script is attached to the Google Form via **Extensions > Apps Script**
- A trigger is set on `onFormSubmit` event (form submit, not spreadsheet)
- `MailApp.sendEmail()` is used with `htmlBody` parameter for HTML formatting
- Applicant's alt email (field 5) is only CC'd if the field is not empty
- Applicant's full name in the subject line is constructed as `givenName + " " + familyName` from form responses
- Signature in the applicant email is a placeholder — update the script when the final signature is ready
