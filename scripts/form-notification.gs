var PRESIDENT_EMAIL = '103524192@student.swin.edu.au';
var SUPERVISOR_SUBASH = 'bahmed@swin.edu.au';
var SUPERVISOR_DIMITRIOS = 'utahir@swin.edu.au';

function onFormSubmit(e) {
  var itemResponses = e.response.getItemResponses();
  var data = {};
  for (var i = 0; i < itemResponses.length; i++) {
    data[itemResponses[i].getItem().getTitle()] = itemResponses[i].getResponse();
  }
  var givenName = data['Given Name'] || '';
  var familyName = data['Family Name'] || '';
  var fullName = (givenName + ' ' + familyName).trim();
  var swinEmail = data['Swinburne Student Email Address'] || '';
  var altEmail = data['Alternative Email Address'] || '';
  Logger.log('Submitter: ' + fullName + ' | Email: ' + swinEmail);
  sendApplicantAcknowledgment(givenName, swinEmail, altEmail);
  sendPresidentNotification(fullName);
  sendSupervisorNotification(fullName, 'Bilal', SUPERVISOR_SUBASH);
  sendSupervisorNotification(fullName, 'Usman', SUPERVISOR_DIMITRIOS);
}

function wrap(content) {
  var html = '<div style="font-family:Arial,sans-serif;font-size:15px;color:#222;max-width:600px;margin:0 auto;padding:32px 24px;">';
  html += '<h2 style="color:#1a1a2e;margin-top:0;">Beta Alpha Psi Xi Sigma</h2>';
  html += content;
  html += '<hr style="border:none;border-top:1px solid #ddd;margin:32px 0;">';
  html += '<p style="font-size:13px;color:#888;margin:0;">This is an automated message. Please do not reply directly to this email.</p>';
  html += '</div>';
  return html;
}

function sendApplicantAcknowledgment(givenName, swinEmail, altEmail) {
  var subject = 'Application Received - Beta Alpha Psi Xi Sigma';
  var content = '<p>Dear ' + givenName + ',</p>';
  content += '<p>Thank you for submitting your application to Beta Alpha Psi Xi Sigma.</p>';
  content += '<p>We are delighted to receive your application and truly appreciate your interest in becoming part of BAP. Beta Alpha Psi offers a wide range of valuable opportunities, including professional development, industry engagement, networking, and leadership experiences.</p>';
  content += '<p>Your application has been received successfully and is currently under review. We will be in touch with you regarding the outcome in due course.</p>';
  content += '<p>If you have any questions in the meantime, please feel free to contact us at <a href="mailto:' + PRESIDENT_EMAIL + '">' + PRESIDENT_EMAIL + '</a>.</p>';
  content += '<p>Kind regards,<br><strong>Beta Alpha Psi Xi Sigma</strong><br>Swinburne University of Technology</p>';
  var html = wrap(content);
  if (!swinEmail && !altEmail) {
    Logger.log('No applicant email found.');
    return;
  }
  var to = swinEmail || altEmail;
  var opts = { htmlBody: html };
  if (swinEmail && altEmail) {
    opts.cc = altEmail;
  }
  try {
    MailApp.sendEmail(to, subject, '', opts);
    Logger.log('Applicant email sent: ' + to);
  } catch (err) {
    Logger.log('Applicant email failed: ' + err.message);
  }
}

function sendPresidentNotification(fullName) {
  var subject = 'New BAP Xi Sigma Membership Application - ' + fullName;
  var content = '<p>Dear President,</p>';
  content += '<p>This is to inform you that a new member application has been submitted for Beta Alpha Psi Xi Sigma.</p>';
  content += '<p>The application has been received successfully and is now ready for review. I would appreciate it if you could please assess the application at your earliest convenience and provide your recommendation or decision accordingly.</p>';
  content += '<p>Please let me know if any additional information is required to support the review process.</p>';
  content += '<p>Kind regards,<br><strong>Beta Alpha Psi Xi Sigma</strong></p>';
  var html = wrap(content);
  try {
    MailApp.sendEmail(PRESIDENT_EMAIL, subject, '', { htmlBody: html });
    Logger.log('President email sent.');
  } catch (err) {
    Logger.log('President email failed: ' + err.message);
  }
}

function sendSupervisorNotification(fullName, firstName, email) {
  var subject = 'New BAP Xi Sigma Membership Application - ' + fullName;
  var content = '<p>Dear ' + firstName + ',</p>';
  content += '<p>This is to inform you that a new member application has been submitted for Beta Alpha Psi Xi Sigma.</p>';
  content += '<p>The application has been received successfully and is now ready for review. I would appreciate it if you could please assess the application at your earliest convenience and provide your recommendation or decision accordingly.</p>';
  content += '<p>Please let me know if any additional information is required to support the review process.</p>';
  content += '<p>Kind regards,<br><strong>Beta Alpha Psi Xi Sigma</strong></p>';
  var html = wrap(content);
  try {
    MailApp.sendEmail(email, subject, '', { htmlBody: html });
    Logger.log('Supervisor email sent: ' + email);
  } catch (err) {
    Logger.log('Supervisor email failed: ' + err.message);
  }
}
