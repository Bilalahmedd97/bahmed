# Form Email Notifications Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up a Google Apps Script on the BAP Xi Sigma application form that sends 4 emails automatically on every submission — one acknowledgment to the applicant and one notification each to the President and 2 supervisors.

**Architecture:** A single `.gs` script file attached to the Google Form, triggered by `onFormSubmit`. It reads the form response fields by index, constructs HTML email bodies, and sends them via `MailApp.sendEmail()`. The script file is also saved in this repo under `scripts/` as a source-of-truth backup.

**Tech Stack:** Google Apps Script (JavaScript), Google Forms `onFormSubmit` trigger, `MailApp` service

---

## File Structure

| File | Action | Purpose |
|---|---|---|
| `scripts/form-notification.gs` | Create | Source-of-truth copy of the Apps Script — paste this into the Google Apps Script editor |

---

### Task 1: Write the Apps Script file

**Files:**
- Create: `scripts/form-notification.gs`

- [ ] **Step 1: Create the scripts directory and write the script**

Create `scripts/form-notification.gs` with the following content:

```javascript
/**
 * BAP Xi Sigma — Form Submission Email Notifications
 *
 * Triggered on every form submission. Sends:
 *   1. Acknowledgment to the applicant
 *   2. Notification to the BAP President
 *   3. Notification to Supervisor Subash Sabhayawansa
 *   4. Notification to Supervisor Dimitrios Salampasis
 *
 * IMPORTANT: Field indices below match the exact order of questions in the form.
 * If questions are reordered in the form, update the indices here accordingly.
 *
 * Field index map (0-based):
 *   0  - Given Name
 *   1  - Family Name
 *   2  - Student ID
 *   3  - Swinburne Student Email Address
 *   4  - Alternative Email Address
 *   5  - Mobile Number
 *   6  - Domestic or International student
 *   7  - Undergraduate or Postgraduate
 *   8  - Degree at Swinburne
 *   9  - Major(s)
 *   10 - Commencement semester
 *   11 - Expected completion semester
 *   12 - Industry placement (Yes/No)
 *   13 - Placement semesters
 *   14 - Current GPA
 *   15 - Why join BAP
 *   16 - Leadership example
 *   17 - Career aspirations
 *   18 - Core values and principles
 *   19 - Work experience
 *   20 - Extra-curricular activities
 *   21 - Relevant achievements
 *   22 - Resume upload
 */

var PRESIDENT_EMAIL = '103524192@student.swin.edu.au';
var SUPERVISOR_SUBASH = 'sabhayawansa@swin.edu.au';
var SUPERVISOR_DIMITRIOS = 'dsalampasis@swin.edu.au';

function onFormSubmit(e) {
  var responses = e.response.getItemResponses();

  // Helper to safely get a response by index
  function getResponse(index) {
    if (responses[index]) {
      return responses[index].getResponse() || '';
    }
    return '';
  }

  var givenName    = getResponse(0);
  var familyName   = getResponse(1);
  var fullName     = givenName + ' ' + familyName;
  var swinEmail    = getResponse(3);
  var altEmail     = getResponse(4);

  sendApplicantAcknowledgment(givenName, swinEmail, altEmail);
  sendPresidentNotification(fullName);
  sendSupervisorNotification(fullName, 'Subash', SUPERVISOR_SUBASH);
  sendSupervisorNotification(fullName, 'Dimitrios', SUPERVISOR_DIMITRIOS);
}

function sendApplicantAcknowledgment(givenName, swinEmail, altEmail) {
  var subject = 'Application Received \u2013 Beta Alpha Psi Xi Sigma';

  var body =
    'Dear ' + givenName + ',\n\n' +
    'Thank you for submitting your application to Beta Alpha Psi Xi Sigma.\n\n' +
    'We are delighted to receive your application and truly appreciate your interest in becoming part of BAP. ' +
    'Beta Alpha Psi offers a wide range of valuable opportunities, including professional development, industry engagement, networking, and leadership experiences.\n\n' +
    'Your application has been received successfully and is currently under review. ' +
    'We will be in touch with you regarding the outcome in due course.\n\n' +
    'If you have any questions in the meantime, please feel free to contact us at 103524192@student.swin.edu.au.\n\n' +
    'Kind regards,\n' +
    'Beta Alpha Psi Xi Sigma\n' +
    'Swinburne University of Technology';

  var options = {};
  if (altEmail) {
    options.cc = altEmail;
  }

  MailApp.sendEmail(swinEmail, subject, body, options);
}

function sendPresidentNotification(fullName) {
  var subject = 'New BAP Xi Sigma Membership Application \u2013 ' + fullName;

  var body =
    'Dear President,\n\n' +
    'This is to inform you that a new member application has been submitted for Beta Alpha Psi Xi Sigma.\n\n' +
    'The application has been received successfully and is now ready for review. ' +
    'I would appreciate it if you could please assess the application at your earliest convenience and provide your recommendation or decision accordingly.\n\n' +
    'Please let me know if any additional information is required to support the review process.\n\n' +
    'Kind regards,\n' +
    'Beta Alpha Psi Xi Sigma';

  MailApp.sendEmail(PRESIDENT_EMAIL, subject, body);
}

function sendSupervisorNotification(fullName, supervisorFirstName, supervisorEmail) {
  var subject = 'New BAP Xi Sigma Membership Application \u2013 ' + fullName;

  var body =
    'Dear ' + supervisorFirstName + ',\n\n' +
    'This is to inform you that a new member application has been submitted for Beta Alpha Psi Xi Sigma.\n\n' +
    'The application has been received successfully and is now ready for review. ' +
    'I would appreciate it if you could please assess the application at your earliest convenience and provide your recommendation or decision accordingly.\n\n' +
    'Please let me know if any additional information is required to support the review process.\n\n' +
    'Kind regards,\n' +
    'Beta Alpha Psi Xi Sigma';

  MailApp.sendEmail(supervisorEmail, subject, body);
}
```

- [ ] **Step 2: Commit the script file**

```bash
git add scripts/form-notification.gs
git commit -m "feat: add Google Apps Script for form submission email notifications"
```

---

### Task 2: Add the script to Google Forms

> This task is done manually in the browser — logged in as `bap.xisigma@gmail.com`.

- [ ] **Step 1: Open the Apps Script editor**

  1. Go to the form: https://docs.google.com/forms/d/19Xs14AzixOjNXVllI-qZwBYIo6ltxZqNcozwncb2ZJ0/edit
  2. Click **Extensions** in the top menu
  3. Click **Apps Script**
  4. The script editor opens in a new tab

- [ ] **Step 2: Paste the script**

  1. Delete all existing code in the editor (select all → delete)
  2. Copy the full contents of `scripts/form-notification.gs`
  3. Paste it into the editor
  4. Click the **Save** icon (floppy disk) or press `Ctrl+S`
  5. Name the project `BAP Xi Sigma - Form Notifications` when prompted

- [ ] **Step 3: Set up the onFormSubmit trigger**

  1. In the Apps Script editor, click the **clock icon** (Triggers) in the left sidebar
  2. Click **+ Add Trigger** (bottom right)
  3. Configure as follows:
     - **Function to run:** `onFormSubmit`
     - **Deployment:** `Head`
     - **Event source:** `From form`
     - **Event type:** `On form submit`
  4. Click **Save**
  5. A Google permissions dialog will appear — click **Review permissions**, select the `bap.xisigma@gmail.com` account, click **Allow**

---

### Task 3: Verify field indices match the live form

> Apps Script reads responses by their position index (0-based). If the form field order ever changes, the indices in the script break. This task confirms the indices are correct.

- [ ] **Step 1: Open the form in edit mode**

  Go to: https://docs.google.com/forms/d/19Xs14AzixOjNXVllI-qZwBYIo6ltxZqNcozwncb2ZJ0/edit

- [ ] **Step 2: Confirm field order matches the index map**

  Count the questions top to bottom (starting at 0) and confirm they match this map:

  | Index | Expected field |
  |---|---|
  | 0 | Given Name |
  | 1 | Family Name |
  | 2 | Student ID |
  | 3 | Swinburne Student Email Address |
  | 4 | Alternative Email Address |
  | 5 | Mobile Number |
  | 6 | Domestic or International student |
  | 7 | Undergraduate or Postgraduate |
  | 8 | Degree at Swinburne |
  | 9 | Major(s) |
  | 10 | Commencement semester |
  | 11 | Expected completion semester |
  | 12 | Industry placement (Yes/No) |
  | 13 | Placement semesters |
  | 14 | Current GPA |
  | 15 | Why join BAP |
  | 16 | Leadership example |
  | 17 | Career aspirations |
  | 18 | Core values and principles |
  | 19 | Work experience |
  | 20 | Extra-curricular activities |
  | 21 | Relevant achievements |
  | 22 | Resume upload |

  If any field is in a different position, update the index map comment and `onFormSubmit` variable assignments in `scripts/form-notification.gs` and re-paste into the editor.

---

### Task 4: Test the integration end-to-end

- [ ] **Step 1: Submit a test response**

  1. Open the live form (not the edit view): click the eye/preview icon in the form editor
  2. Fill in all required fields with test data:
     - Given Name: `Test`
     - Family Name: `Applicant`
     - Student ID: `000000000`
     - Swinburne Email: use a real email address you have access to (to verify receipt)
     - Alternative Email: optionally add a second real email to test the CC
     - Fill remaining required fields with any plausible values
  3. Submit the form

- [ ] **Step 2: Verify applicant acknowledgment email**

  Check the inbox of the Swinburne email address you used. You should receive:

  - **Subject:** `Application Received – Beta Alpha Psi Xi Sigma`
  - **From:** `bap.xisigma@gmail.com`
  - **Salutation:** `Dear Test,`
  - If alt email was provided, it should appear as CC

- [ ] **Step 3: Verify president notification email**

  Check `103524192@student.swin.edu.au`. You should receive:

  - **Subject:** `New BAP Xi Sigma Membership Application – Test Applicant`
  - **From:** `bap.xisigma@gmail.com`
  - **Salutation:** `Dear President,`

- [ ] **Step 4: Verify supervisor notification emails**

  Check `sabhayawansa@swin.edu.au` and `dsalampasis@swin.edu.au`. Each should receive:

  - **Subject:** `New BAP Xi Sigma Membership Application – Test Applicant`
  - **From:** `bap.xisigma@gmail.com`
  - **Salutation:** `Dear Subash,` / `Dear Dimitrios,` respectively

- [ ] **Step 5: Check Apps Script execution log for errors**

  In the Apps Script editor, click **Executions** in the left sidebar. The most recent execution should show status `Completed`. If it shows `Failed`, click it to read the error message and debug accordingly.

- [ ] **Step 6: Delete the test response**

  In the form editor, go to the **Responses** tab and delete the test entry so it doesn't appear in real records.

---

## Future Updates

**To update the applicant email signature** (once finalised):
- Edit `sendApplicantAcknowledgment()` in `scripts/form-notification.gs`
- Re-paste the updated script into the Apps Script editor and save
- Commit the updated `.gs` file

**If form fields are reordered:**
- Update the index map in `onFormSubmit()` and re-paste into the editor
