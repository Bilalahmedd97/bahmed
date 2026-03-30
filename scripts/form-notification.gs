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
    if (index < responses.length && responses[index] != null) {
      return responses[index].getResponse() || '';
    }
    return '';
  }

  var givenName    = getResponse(0);
  var familyName   = getResponse(1);
  var fullName     = (givenName + ' ' + familyName).trim();
  var swinEmail    = getResponse(3);
  var altEmail     = getResponse(4);

  sendApplicantAcknowledgment(givenName, swinEmail, altEmail);
  sendPresidentNotification(fullName);
  sendSupervisorNotification(fullName, 'Subash', SUPERVISOR_SUBASH);
  sendSupervisorNotification(fullName, 'Dimitrios', SUPERVISOR_DIMITRIOS);
}

function sendApplicantAcknowledgment(givenName, swinEmail, altEmail) {
  var subject = 'Application Received – Beta Alpha Psi Xi Sigma';

  var body =
    'Dear ' + givenName + ',\n\n' +
    'Thank you for submitting your application to Beta Alpha Psi Xi Sigma.\n\n' +
    'We are delighted to receive your application and truly appreciate your interest in becoming part of BAP. ' +
    'Beta Alpha Psi offers a wide range of valuable opportunities, including professional development, industry engagement, networking, and leadership experiences.\n\n' +
    'Your application has been received successfully and is currently under review. ' +
    'We will be in touch with you regarding the outcome in due course.\n\n' +
    'If you have any questions in the meantime, please feel free to contact us at ' + PRESIDENT_EMAIL + '.\n\n' +
    'Kind regards,\n' +
    'Beta Alpha Psi Xi Sigma\n' +
    'Swinburne University of Technology';

  if (!swinEmail && !altEmail) {
    Logger.log('Applicant acknowledgment skipped: no email address available.');
    return;
  }

  var to = swinEmail || altEmail;
  var options = {};
  if (swinEmail && altEmail) {
    options.cc = altEmail;
  }

  try {
    MailApp.sendEmail(to, subject, body, options);
  } catch (err) {
    Logger.log('Failed to send email to applicant: ' + err.message);
  }
}

function sendPresidentNotification(fullName) {
  var subject = 'New BAP Xi Sigma Membership Application – ' + fullName;

  var body =
    'Dear President,\n\n' +
    'This is to inform you that a new member application has been submitted for Beta Alpha Psi Xi Sigma.\n\n' +
    'The application has been received successfully and is now ready for review. ' +
    'I would appreciate it if you could please assess the application at your earliest convenience and provide your recommendation or decision accordingly.\n\n' +
    'Please let me know if any additional information is required to support the review process.\n\n' +
    'Kind regards,\n' +
    'Beta Alpha Psi Xi Sigma';

  try {
    MailApp.sendEmail(PRESIDENT_EMAIL, subject, body);
  } catch (err) {
    Logger.log('Failed to send email to president: ' + err.message);
  }
}

function sendSupervisorNotification(fullName, supervisorFirstName, supervisorEmail) {
  var subject = 'New BAP Xi Sigma Membership Application – ' + fullName;

  var body =
    'Dear ' + supervisorFirstName + ',\n\n' +
    'This is to inform you that a new member application has been submitted for Beta Alpha Psi Xi Sigma.\n\n' +
    'The application has been received successfully and is now ready for review. ' +
    'I would appreciate it if you could please assess the application at your earliest convenience and provide your recommendation or decision accordingly.\n\n' +
    'Please let me know if any additional information is required to support the review process.\n\n' +
    'Kind regards,\n' +
    'Beta Alpha Psi Xi Sigma';

  try {
    MailApp.sendEmail(supervisorEmail, subject, body);
  } catch (err) {
    Logger.log('Failed to send email to supervisor ' + supervisorFirstName + ': ' + err.message);
  }
}
