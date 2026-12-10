// Lead emails and retries (plan 18.4). Every user value is escaped before it goes into HTML.

var MAX_EMAIL_ATTEMPTS = 5;          // 18.4 step 4
var STALE_SENDING_MINUTES = 10;      // 18.4 step 3: a SENDING row older than this is retried
var RETRY_BUDGET_MS = 4.5 * 60 * 1000; // stay well inside the 6-minute run limit
var SERVICE_LABELS = {
  solar: 'Solar', construction: 'Construction', drawings: 'Drawings', accounts: 'Accounts',
  websites: 'Websites', other: 'Other'
};

// Steps 1 to 4 of 18.4 for one row. Called after a save, and by the timer through retryPendingEmails.
function sendLeadEmail_(row) {
  var sheet = leadsSheet_();

  // Step 2 first: with no quota the row keeps its status and no attempt is used up.
  if (PropertiesService.getScriptProperties().getProperty('SIMULATE_NO_QUOTA') === 'true' ||
      MailApp.getRemainingDailyQuota() < 1) {
    return { sent: false, reason: 'no-quota' };
  }

  // Step 1: claim the row as SENDING. A row that has used all its attempts becomes FAILED instead.
  var claimed = claimRow_(sheet, row);
  if (!claimed) return { sent: false, reason: 'not-claimed' };
  if (claimed.exhausted) {
    alertDeveloper_('Lead email failed', 'A lead email failed after ' + MAX_EMAIL_ATTEMPTS + ' attempts. Lead ID ' + claimed.leadId + ', row ' + row + '.');
    return { sent: false, reason: 'failed' };
  }

  try {
    MailApp.sendEmail(buildLeadEmail_(claimed));
    setStatus_(sheet, row, 'SENT');
  } catch (err) {
    console.error('lead email failed on row ' + row + ': ' + err);
    var out = claimed.attempts >= MAX_EMAIL_ATTEMPTS ? 'FAILED' : 'PENDING';
    setStatus_(sheet, row, out);
    if (out === 'FAILED') {
      alertDeveloper_('Lead email failed', 'A lead email failed after ' + MAX_EMAIL_ATTEMPTS + ' attempts. Lead ID ' + claimed.leadId + ', row ' + row + '.');
    }
    return { sent: false, reason: 'error' };
  }

  // Plan 18.4: the customer's confirmation goes after the team's email. Its failure never resends the team email.
  if (claimed.email) sendCustomerConfirmation_(claimed);
  return { sent: true };
}

// The customer's thank-you email. Sent once, after the team email has been marked SENT.
function sendCustomerConfirmation_(lead) {
  try {
    MailApp.sendEmail(buildCustomerEmail_(lead));
  } catch (err) {
    console.error('customer confirmation failed for ' + lead.leadId + ': ' + err);
    alertDeveloper_('Customer confirmation failed', 'The customer confirmation did not send. Lead ID ' + lead.leadId + '. The team email was sent.');
  }
}

// Step 1 of 18.4: claim the row under lock as SENDING, with attempts + 1 and the time.
function claimRow_(sheet, row) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return null;
  try {
    var values = sheet.getRange(row, 1, 1, LEADS_HEADERS.length).getValues()[0];
    var status = String(values[COL.STATUS - 1] || '').trim();
    if (status === 'SENT' || status === 'FAILED') return null;

    var used = Number(values[COL.ATTEMPTS - 1] || 0);
    if (used >= MAX_EMAIL_ATTEMPTS) {
      sheet.getRange(row, COL.STATUS).setValue('FAILED');
      SpreadsheetApp.flush();
      return { exhausted: true, leadId: values[COL.LEAD_ID - 1] };
    }

    var attempts = used + 1;
    sheet.getRange(row, COL.STATUS).setValue('SENDING');
    sheet.getRange(row, COL.ATTEMPTS).setValue(attempts);
    sheet.getRange(row, COL.LAST_ATTEMPT).setValue(new Date());
    SpreadsheetApp.flush();

    return {
      row: row,
      leadId: values[COL.LEAD_ID - 1],
      name: values[COL.NAME - 1],
      phone: String(values[COL.PHONE - 1] || ''),
      email: values[COL.EMAIL - 1],
      location: values[COL.LOCATION - 1],
      service: values[COL.SERVICE - 1],
      message: values[COL.MESSAGE - 1],
      source: values[COL.SOURCE - 1],
      received: values[COL.RECEIVED - 1],
      attempts: attempts
    };
  } finally {
    lock.releaseLock();
  }
}

function setStatus_(sheet, row, status) {
  sheet.getRange(row, COL.STATUS).setValue(status);
  SpreadsheetApp.flush();
}

// Timer (installed by Setup.gs every 5 minutes): retries PENDING rows, blank hand-typed rows and stale SENDING rows.
function retryPendingEmails() {
  var sheet = leadsSheet_();
  var last = sheet.getLastRow();
  if (last < 2) return;
  var started = Date.now();
  var staleBefore = Date.now() - STALE_SENDING_MINUTES * 60 * 1000;
  var values = sheet.getRange(2, 1, last - 1, LEADS_HEADERS.length).getValues();

  for (var i = 0; i < values.length; i++) {
    if (Date.now() - started > RETRY_BUDGET_MS) break;
    var status = String(values[i][COL.STATUS - 1] || '').trim();
    var due = false;
    if (status === 'PENDING') due = true;
    else if (status === '' && values[i][COL.NAME - 1] && values[i][COL.PHONE - 1]) due = true; // hand-typed row
    else if (status === 'SENDING') {
      var when = values[i][COL.LAST_ATTEMPT - 1];
      due = !(when instanceof Date) || when.getTime() < staleBefore;
    }
    if (due) sendLeadEmail_(i + 2);
  }
}

// Visual parts of the final template. Images live on the website (public/email/), so mail apps load them
// from the site. Icons are line icons in the brand green; the header and footer are corner art.
// Images are attached inline (Art.gs) and referenced as cid:<name>, so no website request is needed.

// Colours from the final template (brand greens, dark ink, soft text, light rules).
var MAIL_COLOURS = {
  page: '#EEF6F0',
  card: '#FFFFFF',
  green: '#1D6B45',
  ink: '#1F2D27',
  soft: '#55655D',
  rule: '#CFE6D7',
  tint: '#DDF2E4',
  bar: '#9ED3B1'
};
var MAIL_FONT = 'Arial, Helvetica, sans-serif';

// Business details shown to customers (plan 18.4). The same values as content/site.ts;
// tests/unit/apps-script.test.ts fails if they drift apart.
var BUSINESS = {
  name: 'Thriveni Enterprise',
  tagline: 'Sustainable power solutions',
  phoneDisplay: '+91 97046 18853',
  phoneTel: '+919704618853',
  whatsapp: '919704618853',
  email: 'thrivenienterprise@gmail.com'
};

// Plan 18.4 step 5: the team's lead email, matching the final template.
function buildLeadEmail_(lead) {
  var props = PropertiesService.getScriptProperties();
  var serviceLabel = SERVICE_LABELS[lead.service] || 'Other';
  var location = lead.location ? String(lead.location) : 'Location not given';
  var subject = 'New enquiry: ' + serviceLabel + ' | ' + String(lead.name) + ' | ' + location;
  var received = receivedText_(lead.received);
  var phone = formatPhone_(String(lead.phone));
  var waLink = 'https://wa.me/91' + String(lead.phone);
  var message = lead.message ? '“' + escapeHtml_(lead.message).replace(/\n/g, '<br>') + '”' : 'No message was written.';

  var facts = [
    { icon: 'doc', label: 'Reference', value: pill_(lead.leadId) },
    { icon: 'phone', label: 'Phone', value: bold_(phone) },
    { icon: 'mail', label: 'Email', value: lead.email ? bold_(lead.email) : escapeHtml_('Not given') },
    { icon: 'sun', label: 'Service', value: escapeHtml_(serviceLabel) }
  ];
  if (lead.location) facts.push({ icon: 'pin', label: 'Area', value: escapeHtml_(lead.location) });
  facts.push({ icon: 'clock', label: 'Enquiry Time', value: escapeHtml_(received) });

  var buttons = actionButton_('Call ' + phone, 'tel:+91' + lead.phone, MAIL_COLOURS.green, MAIL_COLOURS.card, null, 'icon-phone-white') +
    actionButton_('WhatsApp the customer', waLink, MAIL_COLOURS.card, MAIL_COLOURS.green, MAIL_COLOURS.green, 'icon-whatsapp') +
    (lead.email ? actionButton_('Email the customer', 'mailto:' + lead.email, MAIL_COLOURS.card, MAIL_COLOURS.green, MAIL_COLOURS.green, 'icon-mail') : '');

  var rows =
    headerRow_() +
    row_('<div style="font-family:' + MAIL_FONT + ';font-size:32px;line-height:1.2;font-weight:bold;color:' + MAIL_COLOURS.green + ';">New website enquiry</div>' +
      '<div style="font-family:' + MAIL_FONT + ';font-size:16px;color:' + MAIL_COLOURS.soft + ';margin-top:10px;">' + escapeHtml_(lead.name) + ' wants ' + escapeHtml_(serviceLabel) + '.</div>', '28px 36px 12px') +
    row_('<div style="font-family:' + MAIL_FONT + ';font-size:16px;line-height:1.6;color:' + MAIL_COLOURS.ink + ';">Hello team,</div>' +
      '<div style="font-family:' + MAIL_FONT + ';font-size:16px;line-height:1.6;color:' + MAIL_COLOURS.ink + ';margin-top:8px;">A new enquiry has come in from the website. The key details are below.</div>', '8px 36px 16px') +
    row_(factCard_(facts), '4px 36px 16px') +
    row_(buttons, '4px 36px 12px') +
    row_('<div style="font-family:' + MAIL_FONT + ';font-size:15px;font-weight:bold;color:' + MAIL_COLOURS.green + ';">Message</div>' +
      '<div style="margin-top:10px;border-left:3px solid ' + MAIL_COLOURS.green + ';padding:4px 0 4px 16px;font-family:' + MAIL_FONT + ';font-size:16px;line-height:1.6;color:' + MAIL_COLOURS.ink + ';font-style:italic;word-break:break-word;">' + message + '</div>', '12px 36px 36px') +
    footerRow_();

  var html = mailFrame_('New enquiry: ' + serviceLabel, 'New enquiry from ' + lead.name + ' for ' + serviceLabel, rows);

  var text = 'New website enquiry\n' +
    lead.name + ' wants ' + serviceLabel + '.\n\n' +
    'Hello team,\nA new enquiry has come in from the website. The key details are below.\n\n' +
    'Reference: ' + lead.leadId + '\n' +
    'Phone: ' + phone + '\n' +
    'Email: ' + (lead.email || 'Not given') + '\n' +
    'Service: ' + serviceLabel + '\n' +
    (lead.location ? 'Area: ' + lead.location + '\n' : '') +
    'Enquiry Time: ' + received + '\n\n' +
    'Message: ' + (lead.message || 'No message was written.') + '\n\n' +
    BUSINESS.tagline + '\n';

  var mail = { to: props.getProperty('NOTIFY_TO'), subject: subject, body: text, htmlBody: html, name: BUSINESS.name, inlineImages: artInline_(html) };
  if (lead.email) mail.replyTo = lead.email;
  return mail;
}

// The thank-you email to the customer, matching the final template. Replies go to the public business
// address, never to the team's own inbox.
function buildCustomerEmail_(lead) {
  var serviceLabel = SERVICE_LABELS[lead.service] || 'Other';
  var first = firstName_(lead.name);
  var received = receivedText_(lead.received);
  var phone = formatPhone_(String(lead.phone));
  var waLink = 'https://wa.me/' + BUSINESS.whatsapp;
  var about = lead.service === 'other' ? 'your enquiry' : serviceLabel;
  var subject = 'Thank you for your enquiry, ' + first + ' | ' + BUSINESS.name;

  var facts = [{ icon: 'doc', label: 'Reference', value: pill_(lead.leadId) }, { icon: 'sun', label: 'Service', value: escapeHtml_(serviceLabel) }];
  if (lead.location) facts.push({ icon: 'pin', label: 'Area', value: escapeHtml_(lead.location) });
  facts.push({ icon: 'calendar', label: 'Received', value: escapeHtml_(received) });

  var steps = [
    'We call you on the number you gave, to understand what you need.',
    'We explain what it takes. Plain answers, with no obligation.',
    'You get a written quote. Every item and price is listed before any work starts.'
  ];

  var rows =
    headerRow_() +
    row_('<div style="font-family:' + MAIL_FONT + ';font-size:20px;font-weight:bold;color:' + MAIL_COLOURS.green + ';">Dear ' + escapeHtml_(first) + ',</div>', '28px 36px 12px') +
    row_('<div style="font-family:' + MAIL_FONT + ';font-size:16px;line-height:1.7;color:' + MAIL_COLOURS.ink + ';">' +
      'Thank you for contacting ' + escapeHtml_(BUSINESS.name) + ' about ' + escapeHtml_(about) + '. Our team has your details and will call you on ' + pill_(phone, 'phone') +
      ' to understand what you need.</div>' +
      '<div style="font-family:' + MAIL_FONT + ';font-size:16px;line-height:1.7;color:' + MAIL_COLOURS.ink + ';margin-top:14px;">' +
      'Your reference is ' + pill_(lead.leadId) + '. Please quote it if you write to us about this enquiry.</div>', '0 36px 16px') +
    row_(factCard_(facts), '4px 36px 22px') +
    row_(sectionTitle_('What happens next') + stepList_(steps), '4px 36px 22px') +
    row_(actionButton_('Call ' + BUSINESS.phoneDisplay, 'tel:' + BUSINESS.phoneTel, MAIL_COLOURS.green, MAIL_COLOURS.card, null, 'icon-phone-white') +
      actionButton_('Message us on WhatsApp', waLink, MAIL_COLOURS.card, MAIL_COLOURS.green, MAIL_COLOURS.green, 'icon-whatsapp'), '4px 36px 36px') +
    footerRow_();

  var html = mailFrame_(BUSINESS.name + ': thank you for your enquiry', 'We have your enquiry, ' + first + '. Reference ' + lead.leadId + '.', rows);

  var text = 'Dear ' + first + ',\n\n' +
    'Thank you for contacting ' + BUSINESS.name + ' about ' + about + '. Our team has your details and will call you on ' + phone + ' to understand what you need.\n\n' +
    'Your reference is ' + lead.leadId + '. Please quote it if you write to us about this enquiry.\n\n' +
    'Reference: ' + lead.leadId + '\nService: ' + serviceLabel + '\n' +
    (lead.location ? 'Area: ' + lead.location + '\n' : '') +
    'Received: ' + received + '\n\n' +
    'What happens next\n' +
    '1. ' + steps[0] + '\n2. ' + steps[1] + '\n3. ' + steps[2] + '\n\n' +
    'Call us: ' + BUSINESS.phoneDisplay + '\nWhatsApp: ' + waLink + '\n\n' +
    BUSINESS.name + ' | ' + BUSINESS.tagline + '\n';

  return {
    to: lead.email,
    replyTo: BUSINESS.email,
    name: BUSINESS.name,
    subject: subject,
    body: text,
    htmlBody: html,
    inlineImages: artInline_(html)
  };
}

// The page every email shares: a 600 px card on the page colour, full width on phones.
function mailFrame_(title, preheader, rows) {
  return '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml_(title) + '</title>' +
    '<style>@media only screen and (max-width:480px){' +
    '.wrap{width:100% !important;border-radius:0 !important;}' +
    '.pad{padding-left:20px !important;padding-right:20px !important;}' +
    '.art{display:none !important;width:0 !important;}' +
    '.hd{width:auto !important;}' +
    '}</style></head>' +
    '<body style="margin:0;padding:0;background:' + MAIL_COLOURS.page + ';">' +
    '<div style="display:none;max-height:0;overflow:hidden;color:' + MAIL_COLOURS.page + ';">' + escapeHtml_(preheader) + '</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' + MAIL_COLOURS.page + ';">' +
    '<tr><td align="center" style="padding:24px 12px;">' +
    '<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:' + MAIL_COLOURS.card + ';border-radius:16px;overflow:hidden;">' +
    rows +
    '</table></td></tr></table></body></html>';
}

// The header: brand name and tagline on the corner art, with a short green bar under them.
function headerRow_() {
  return '<tr><td colspan="3" style="padding:0;background:#F4FAF6;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4FAF6;"><tr>' +
    '<td class="pad hd" width="360" valign="top" style="width:360px;padding:30px 0 30px 36px;">' +
    '<div style="font-family:' + MAIL_FONT + ';font-size:24px;font-weight:bold;color:' + MAIL_COLOURS.green + ';">' + escapeHtml_(BUSINESS.name) + '</div>' +
    '<div style="font-family:' + MAIL_FONT + ';font-size:14px;color:' + MAIL_COLOURS.soft + ';margin-top:4px;">' + escapeHtml_(BUSINESS.tagline) + '</div>' +
    '<div style="width:64px;height:3px;background:' + MAIL_COLOURS.bar + ';margin-top:14px;font-size:0;line-height:0;">&nbsp;</div>' +
    '</td>' +
    '<td class="art" width="240" valign="top" style="width:240px;padding:0;">' +
    '<img src="cid:header-right" width="240" height="150" alt="" style="display:block;border:0;width:240px;height:150px;"></td>' +
    '</tr></table></td></tr>';
}

// The footer: corner art on each side, the brand line between them.
function footerRow_() {
  return '<tr><td colspan="3" style="padding:0;background:#FFFFFF;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' +
    '<td class="art" width="150" valign="bottom" style="width:150px;padding:0;"><img src="cid:footer-left" width="150" height="80" alt="" style="display:block;border:0;width:150px;height:80px;"></td>' +
    '<td class="hd" align="center" valign="middle" style="font-family:' + MAIL_FONT + ';font-size:13px;color:' + MAIL_COLOURS.soft + ';padding:24px 12px;">' +
    '<strong style="color:' + MAIL_COLOURS.ink + ';">' + escapeHtml_(BUSINESS.name) + '</strong> | ' + escapeHtml_(BUSINESS.tagline) + '</td>' +
    '<td class="art" width="150" valign="bottom" style="width:150px;padding:0;"><img src="cid:footer-right" width="150" height="80" alt="" style="display:block;border:0;width:150px;height:80px;margin-left:auto;"></td>' +
    '</tr></table></td></tr>';
}

// One full-width content row with the shared side padding.
function row_(inner, padding) {
  return '<tr><td colspan="3" class="pad" style="padding:' + (padding || '20px 36px') + ';">' + inner + '</td></tr>';
}

// A line icon, from the website's email folder.
function icon_(name, size) {
  var px = size || 20;
  return '<img src="cid:icon-' + name + '" width="' + px + '" height="' + px + '" alt="" style="display:block;border:0;width:' + px + 'px;height:' + px + 'px;">';
}

// A tinted pill for the reference and phone numbers. An optional icon sits in front.
function pill_(text, icon) {
  var iconHtml = icon ? '<img src="cid:icon-' + icon + '" width="14" height="14" alt="" style="display:inline-block;vertical-align:-2px;border:0;width:14px;height:14px;margin-right:6px;">' : '';
  return '<span style="display:inline-block;background:' + MAIL_COLOURS.tint + ';color:' + MAIL_COLOURS.green + ';border-radius:999px;padding:3px 12px;font-family:' + MAIL_FONT + ';font-weight:bold;white-space:nowrap;">' +
    iconHtml + escapeHtml_(text) + '</span>';
}

function bold_(text) {
  return '<strong style="color:' + MAIL_COLOURS.ink + ';">' + escapeHtml_(text) + '</strong>';
}

// The card of facts: icon, label and value per row, with a thin rule between rows.
function factCard_(facts) {
  var rows = facts.map(function (f, i) {
    var last = i === facts.length - 1;
    var rule = last ? '' : 'border-bottom:1px solid ' + MAIL_COLOURS.rule + ';';
    return '<tr>' +
      '<td valign="middle" style="width:36px;padding:12px 0;' + rule + '">' + icon_(f.icon, 20) + '</td>' +
      '<td valign="middle" style="width:130px;padding:12px 0;font-family:' + MAIL_FONT + ';font-size:15px;color:' + MAIL_COLOURS.soft + ';' + rule + '">' + escapeHtml_(f.label) + '</td>' +
      '<td valign="middle" style="padding:12px 0;font-family:' + MAIL_FONT + ';font-size:15px;color:' + MAIL_COLOURS.ink + ';word-break:break-word;' + rule + '">' + f.value + '</td>' +
      '</tr>';
  }).join('');
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ' + MAIL_COLOURS.rule + ';border-radius:14px;padding:4px 18px;">' + rows + '</table>';
}

// A heading in the brand green, with a short bar under it.
function sectionTitle_(text) {
  return '<div style="font-family:' + MAIL_FONT + ';font-size:18px;font-weight:bold;color:' + MAIL_COLOURS.green + ';">' + escapeHtml_(text) + '</div>' +
    '<div style="width:48px;height:3px;background:' + MAIL_COLOURS.bar + ';margin:8px 0 14px;font-size:0;line-height:0;">&nbsp;</div>';
}

// Numbered steps as a table, so the numbers line up in every mail app.
function stepList_(lines) {
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + lines.map(function (line, i) {
    return '<tr>' +
      '<td valign="top" style="width:40px;padding:0 0 12px;">' +
      '<div style="width:26px;height:26px;line-height:26px;text-align:center;border-radius:13px;background:' + MAIL_COLOURS.tint + ';color:' + MAIL_COLOURS.green + ';font-family:' + MAIL_FONT + ';font-size:13px;font-weight:bold;">' + (i + 1) + '</div></td>' +
      '<td valign="top" style="padding:3px 0 12px;font-family:' + MAIL_FONT + ';font-size:15px;line-height:1.5;color:' + MAIL_COLOURS.ink + ';">' + escapeHtml_(line) + '</td>' +
      '</tr>';
  }).join('') + '</table>';
}

function firstName_(name) {
  var part = String(name || '').trim().split(/\s+/)[0];
  return part || 'there';
}

function formatPhone_(digits) {
  return '+91 ' + digits.slice(0, 5) + ' ' + digits.slice(5);
}

// A hand-typed row can have no Received date (plan 18.4 step 5). Send it anyway, with a plain note instead.
function receivedText_(value) {
  var when = new Date(value);
  return isNaN(when.getTime())
    ? 'Time not recorded'
    : Utilities.formatDate(when, 'Asia/Kolkata', 'dd MMM yyyy, HH:mm') + ' IST';
}

// A full-width button, filled or outlined. The icon sits in front of the label.
function actionButton_(label, href, bg, textColour, border, iconFile) {
  var outline = border ? 'border:2px solid ' + border + ';' : '';
  var iconHtml = iconFile ? '<img src="cid:' + iconFile + '" width="20" height="20" alt="" style="display:inline-block;vertical-align:-5px;border:0;width:20px;height:20px;margin-right:10px;">' : '';
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px;">' +
    '<tr><td align="center" bgcolor="' + bg + '" style="background:' + bg + ';border-radius:12px;' + outline + '">' +
    '<a href="' + escapeHtml_(href) + '" style="display:block;padding:15px 20px;font-family:' + MAIL_FONT + ';font-size:17px;font-weight:bold;color:' + textColour + ';text-decoration:none;">' +
    iconHtml + escapeHtml_(label) + '</a></td></tr></table>';
}

function escapeHtml_(value) {
  return String(value === null || value === undefined ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Rule for alerts: one message to the developer, never with lead details beyond the ID.
function alertDeveloper_(subject, text) {
  try {
    var to = PropertiesService.getScriptProperties().getProperty('ALERT_TO');
    if (to) MailApp.sendEmail({ to: to, subject: '[Thriveni leads] ' + subject, body: text });
  } catch (err) {
    console.error('alert failed: ' + err);
  }
}
