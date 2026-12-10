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

// Colours are the site's own tokens (components/v4/te4.css).
// Five colours only: white, lavender (#E6E6FA), thistle (#D8BFD8), plum (#DDA0DD) and the website's
// background (#EBEEE8). Text uses the website's ink (#0F1D18): without a dark colour the text cannot be read.
var MAIL_COLOURS = {
  bg: '#EBEEE8',       // page: the website background
  white: '#FFFFFF',    // content and the logo mark
  lavender: '#E6E6FA', // header band, highlight tint, the light panel
  thistle: '#D8BFD8', // rules, outline buttons and the accent line under the header
  plum: '#DDA0DD',     // primary buttons and the logo mark
  ink: '#0F1D18',      // all text (the website's own text colour)
  // Aliases used by the layout code, mapped to the five colours above.
  paper: '#E6E6FA',
  soft: '#0F1D18',
  deep: '#0F1D18',
  rule: '#D8BFD8',
  head: '#E6E6FA',
  headInk: '#0F1D18',
  headSoft: '#0F1D18',
  lavenderRule: '#D8BFD8',
  action: '#DDA0DD',
  tint: '#E6E6FA',
  tintInk: '#0F1D18'
};
var MAIL_FONT = 'Arial, Helvetica, sans-serif';

// Business details shown to customers (plan 18.4). The same values as content/site.ts;
// tests/unit/apps-script.test.ts fails if they drift apart.
var BUSINESS = {
  name: 'Thriveni Enterprise',
  place: 'Hyderabad, Telangana',
  phoneDisplay: '+91 97046 18853',
  phoneTel: '+919704618853',
  whatsapp: '919704618853',
  email: 'thrivenienterprise@gmail.com',
  website: 'https://www.thrivenienterprise.com',
  websiteText: 'www.thrivenienterprise.com',
  services: 'Solar, construction, drawings, accounts and websites, from one team.'
};

// Highlight for key values (phone, reference, email). A tint of the brand green, not a box.

// Plan 18.4 step 5: the team's lead email. A full-width page in the brand colours: a green header,
// key facts with the important values highlighted, the message and the next steps. No card.
function buildLeadEmail_(lead) {
  var props = PropertiesService.getScriptProperties();
  var serviceLabel = SERVICE_LABELS[lead.service] || 'Other';
  var location = lead.location ? String(lead.location) : 'Location not given';
  var subject = 'New enquiry: ' + serviceLabel + ' | ' + String(lead.name) + ' | ' + location;
  var received = receivedText_(lead.received);
  var sheetLink = 'https://docs.google.com/spreadsheets/d/' + props.getProperty('SHEET_ID') + '/edit';
  var phone = String(lead.phone);
  var shownPhone = formatPhone_(phone);
  var waLink = 'https://wa.me/91' + phone;
  var message = lead.message ? escapeHtml_(lead.message).replace(/\n/g, '<br>') : 'No message was written.';
  var thankYou = lead.email
    ? 'The customer also gets a thank-you email automatically.'
    : 'No email was given, so no thank-you email is sent. Call or WhatsApp them.';

  var facts = [
    ['Reference', hl_(lead.leadId)],
    ['Phone', hl_(shownPhone)],
    ['Email', lead.email ? hl_(lead.email) : 'Not given'],
    ['Service', escapeHtml_(serviceLabel)],
    ['Area', escapeHtml_(location)],
    ['Came from', escapeHtml_(lead.source || 'Not given')],
    ['Received', escapeHtml_(received)]
  ];

  var buttons = actionButton_('Call ' + shownPhone, 'tel:+91' + phone, MAIL_COLOURS.action, MAIL_COLOURS.ink, null) +
    actionButton_('WhatsApp the customer', waLink, MAIL_COLOURS.white, MAIL_COLOURS.ink, MAIL_COLOURS.thistle);
  if (lead.email) {
    buttons += actionButton_('Email the customer', 'mailto:' + lead.email + '?subject=' + encodeURIComponent('Your enquiry at Thriveni Enterprise'), MAIL_COLOURS.white, MAIL_COLOURS.ink, MAIL_COLOURS.thistle);
  }

  var rows =
    brandHeader_('New website enquiry', escapeHtml_(lead.name) + ' wants ' + escapeHtml_(serviceLabel) + '.') +

    row_('<div style="font-size:16px;line-height:1.7;color:' + MAIL_COLOURS.ink + ';">Hello team,</div>' +
      '<div style="font-size:16px;line-height:1.7;color:' + MAIL_COLOURS.ink + ';margin-top:6px;">A new enquiry has come in from the website. The key details are below.</div>', '28px 40px 8px') +

    row_(factTable_(facts), '12px 40px 8px') +

    row_(buttons, '20px 40px 8px') +

    row_(sectionTitle_('Message') +
      '<div style="border-left:3px solid ' + MAIL_COLOURS.deep + ';padding:4px 0 4px 18px;font-size:16px;line-height:1.7;color:' + MAIL_COLOURS.ink + ';word-break:break-word;">' + message + '</div>', '24px 40px 8px') +

    row_(sectionTitle_('Next steps') +
      stepList_([
        'Call or WhatsApp the customer.',
        'Set Follow-up in the sheet to Contacted, Quoted, Won or Lost.',
        'To answer by email, reply to this message. It goes straight to the customer.'
      ]) +
      '<div style="font-size:14px;line-height:1.6;color:' + MAIL_COLOURS.soft + ';margin-top:4px;">' + escapeHtml_(thankYou) + '</div>', '24px 40px 8px') +

    footerRow_('<a href="' + escapeHtml_(sheetLink) + '" style="color:' + MAIL_COLOURS.deep + ';font-weight:bold;text-decoration:none;">Open the sheet</a>' +
      ' · Sent by the enquiry form at ' + escapeHtml_(BUSINESS.websiteText) + '.');

  var html = mailFrame_('New enquiry: ' + serviceLabel, lead.name + ' wants ' + serviceLabel + '. Call ' + shownPhone + '.', rows);

  var text = 'NEW WEBSITE ENQUIRY\n' +
    'Reference: ' + lead.leadId + '\n' + received + '\n\n' +
    'Name: ' + lead.name + '\n' +
    'Service: ' + serviceLabel + '\n' +
    'Phone: ' + shownPhone + '\n' +
    'Email: ' + (lead.email || 'Not given') + '\n' +
    'Area: ' + (lead.location || 'Not given') + '\n' +
    'Came from: ' + (lead.source || 'Not given') + '\n\n' +
    'Message:\n' + (lead.message || 'No message was written.') + '\n\n' +
    'Next steps:\n' +
    '1. Call or WhatsApp the customer: ' + shownPhone + ' / ' + waLink + '\n' +
    '2. Set Follow-up in the sheet: ' + sheetLink + '\n' +
    '3. To answer by email, reply to this message.\n\n' +
    thankYou + '\n';

  var mail = { to: props.getProperty('NOTIFY_TO'), name: 'Thriveni leads', subject: subject, body: text, htmlBody: html };
  if (lead.email) mail.replyTo = lead.email;
  return mail;
}

// The thank-you email to the customer, written as a short letter. The team's own inbox never appears
// in it: replies go to the public business address, which is already printed on the website.
function buildCustomerEmail_(lead) {
  var serviceLabel = SERVICE_LABELS[lead.service] || 'Other';
  var first = firstName_(lead.name);
  var received = receivedText_(lead.received);
  var phone = formatPhone_(String(lead.phone));
  var waLink = 'https://wa.me/' + BUSINESS.whatsapp;
  var subject = 'Thank you for your enquiry, ' + first + ' | ' + BUSINESS.name;

  var facts = [
    ['Reference', hl_(lead.leadId)],
    ['Service', escapeHtml_(serviceLabel)]
  ];
  if (lead.location) facts.push(['Area', escapeHtml_(lead.location)]);
  facts.push(['Received', escapeHtml_(received)]);

  var steps = [
    'We call you on the number you gave, to understand what you need.',
    'We explain what it takes. Plain answers, with no obligation.',
    'You get a written quote. Every item and price is listed before any work starts.'
  ];

  var contact = [
    ['Phone', '<a href="tel:' + BUSINESS.phoneTel + '" style="color:' + MAIL_COLOURS.ink + ';text-decoration:none;">' + escapeHtml_(BUSINESS.phoneDisplay) + '</a>'],
    ['Email', '<a href="mailto:' + BUSINESS.email + '" style="color:' + MAIL_COLOURS.ink + ';text-decoration:none;">' + escapeHtml_(BUSINESS.email) + '</a>'],
    ['Website', '<a href="' + BUSINESS.website + '" style="color:' + MAIL_COLOURS.ink + ';text-decoration:none;">' + escapeHtml_(BUSINESS.websiteText) + '</a>']
  ];

  var rows =
    brandHeader_('Thank you, ' + escapeHtml_(first) + '.', 'We have your enquiry and it is in good hands.') +

    row_('<div style="font-size:16px;line-height:1.7;color:' + MAIL_COLOURS.ink + ';">Dear ' + escapeHtml_(first) + ',</div>' +
      '<div style="font-size:16px;line-height:1.7;color:' + MAIL_COLOURS.ink + ';margin-top:14px;">Thank you for contacting ' + BUSINESS.name + ' about ' + escapeHtml_(serviceLabel) + '. Our team has your details and will call you on ' + hl_(phone) + ' to understand what you need.</div>' +
      '<div style="font-size:16px;line-height:1.7;color:' + MAIL_COLOURS.ink + ';margin-top:14px;">Your reference is ' + hl_(lead.leadId) + '. Please quote it if you write to us about this enquiry.</div>', '28px 40px 8px') +

    row_(factTable_(facts), '16px 40px 8px') +

    row_(sectionTitle_('What happens next') + stepList_(steps), '16px 40px 8px') +

    row_(actionButton_('Call ' + BUSINESS.phoneDisplay, 'tel:' + BUSINESS.phoneTel, MAIL_COLOURS.action, MAIL_COLOURS.ink, null) +
      actionButton_('Message us on WhatsApp', waLink, MAIL_COLOURS.white, MAIL_COLOURS.ink, MAIL_COLOURS.thistle), '20px 40px 8px') +

    row_('<div style="font-size:16px;line-height:1.7;color:' + MAIL_COLOURS.ink + ';">You do not need to do anything else. If you would rather write, reply to this email.</div>' +
      '<div style="font-size:18px;font-weight:bold;line-height:1.4;color:' + MAIL_COLOURS.ink + ';margin-top:24px;">' + escapeHtml_(BUSINESS.name) + '</div>' +
      '<div style="font-size:14px;color:' + MAIL_COLOURS.soft + ';margin-top:2px;">' + escapeHtml_(BUSINESS.place) + '</div>' +
      '<div style="margin-top:16px;">' + factTable_(contact) + '</div>' +
      '<div style="font-size:13px;line-height:1.6;color:' + MAIL_COLOURS.soft + ';margin-top:16px;">' + escapeHtml_(BUSINESS.services) + '</div>', '28px 40px 8px') +

    footerRow_('You are receiving this because you sent an enquiry through ' + escapeHtml_(BUSINESS.websiteText) + '. Replies go to our team.');

  var html = mailFrame_(BUSINESS.name + ': thank you for your enquiry', 'We have your enquiry, ' + first + '. Reference ' + lead.leadId + '.', rows);

  var text = 'Thank you, ' + first + '.\n\n' +
    'Dear ' + first + ',\n\n' +
    'Thank you for contacting ' + BUSINESS.name + ' about ' + serviceLabel + '. Our team has your details and will call you on ' + phone + ' to understand what you need.\n\n' +
    'Your reference is ' + lead.leadId + '. Please quote it if you write to us about this enquiry.\n\n' +
    'Reference: ' + lead.leadId + '\n' +
    'Service: ' + serviceLabel + '\n' +
    (lead.location ? 'Area: ' + lead.location + '\n' : '') +
    'Received: ' + received + '\n\n' +
    'What happens next\n' +
    '1. We call you on the number you gave, to understand what you need.\n' +
    '2. We explain what it takes. Plain answers, with no obligation.\n' +
    '3. You get a written quote. Every item and price is listed before any work starts.\n\n' +
    'Call us: ' + BUSINESS.phoneDisplay + '\n' +
    'WhatsApp: ' + waLink + '\n\n' +
    'You do not need to do anything else. If you would rather write, reply to this email.\n\n' +
    BUSINESS.name + '\n' +
    BUSINESS.place + '\n' +
    'Phone:   ' + BUSINESS.phoneDisplay + '\n' +
    'Email:   ' + BUSINESS.email + '\n' +
    'Website: ' + BUSINESS.website + '\n' +
    BUSINESS.services + '\n\n' +
    'You are receiving this because you sent an enquiry through ' + BUSINESS.websiteText + '. Replies go to our team.\n';

  return {
    to: lead.email,
    // The public business address, never the team's inbox: the customer must not see it.
    replyTo: BUSINESS.email,
    name: BUSINESS.name,
    subject: subject,
    body: text,
    htmlBody: html
  };
}

// The page every email shares. Full width, no card: the body is the brand's paper colour and
// the content runs edge to edge on a phone (a 640 px column on a laptop).
function mailFrame_(title, preheader, rows) {
  return '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml_(title) + '</title>' +
    '<style>@media only screen and (max-width:480px){' +
    '.pad{padding-left:22px !important;padding-right:22px !important;}' +
    '.name{font-size:26px !important;}' +
    '}</style></head>' +
    '<body style="margin:0;padding:0;background:' + MAIL_COLOURS.bg + ';font-family:' + MAIL_FONT + ';">' +
    '<div style="display:none;max-height:0;overflow:hidden;color:' + MAIL_COLOURS.paper + ';">' + escapeHtml_(preheader) + '</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' + MAIL_COLOURS.bg + ';">' +
    '<tr><td align="center">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:' + MAIL_COLOURS.white + ';font-family:' + MAIL_FONT + ';">' +
    rows +
    '</table></td></tr></table></body></html>';
}

// The green header band: brand mark and name, then the title and a line under it.
function brandHeader_(title, subtitle) {
  return '<tr><td class="pad" style="background:' + MAIL_COLOURS.head + ';padding:30px 40px 30px;border-bottom:4px solid ' + MAIL_COLOURS.thistle + ';">' +
    '<table role="presentation" cellpadding="0" cellspacing="0"><tr>' +
    '<td style="width:30px;height:30px;background:' + MAIL_COLOURS.action + ';border-radius:6px;text-align:center;font-family:' + MAIL_FONT + ';font-size:16px;font-weight:bold;color:' + MAIL_COLOURS.ink + ';line-height:30px;">T</td>' +
    '<td style="padding-left:12px;font-family:' + MAIL_FONT + ';font-size:15px;font-weight:bold;color:' + MAIL_COLOURS.headInk + ';">Thriveni Enterprise</td>' +
    '</tr></table>' +
    '<div class="name" style="font-family:' + MAIL_FONT + ';font-size:32px;font-weight:bold;line-height:1.2;color:' + MAIL_COLOURS.headInk + ';margin-top:28px;">' + title + '</div>' +
    '<div style="font-family:' + MAIL_FONT + ';font-size:16px;line-height:1.5;color:' + MAIL_COLOURS.headSoft + ';margin-top:10px;">' + subtitle + '</div>' +
    '</td></tr>';
}

// The footer line, in the soft colour, with a rule above it.
function footerRow_(inner) {
  return '<tr><td class="pad" style="padding:22px 40px 30px;border-top:1px solid ' + MAIL_COLOURS.rule + ';font-family:' + MAIL_FONT + ';font-size:12px;line-height:1.6;color:' + MAIL_COLOURS.soft + ';">' + inner + '</td></tr>';
}

// A highlighted value: the brand tint behind bold brand-green text. Used for phone, reference and email.
function hl_(text) {
  return '<span style="background:' + MAIL_COLOURS.tint + ';color:' + MAIL_COLOURS.tintInk + ';font-weight:bold;padding:2px 7px;border-radius:4px;">' + escapeHtml_(text) + '</span>';
}

// One full-width content row with the shared side padding.
function row_(inner, padding) {
  return '<tr><td class="pad" style="padding:' + (padding || '20px 40px') + ';">' + inner + '</td></tr>';
}

// A small heading above a block of content, in the brand green.
function sectionTitle_(text) {
  return '<div style="font-family:' + MAIL_FONT + ';font-size:14px;font-weight:bold;color:' + MAIL_COLOURS.deep + ';margin-bottom:12px;">' + escapeHtml_(text) + '</div>';
}

// Label and value rows separated by a thin rule. No boxes: the values carry the emphasis.
// Values are passed already escaped (or as hl_ markup).
function factTable_(items) {
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + items.map(function (item) {
    return '<tr>' +
      '<td style="width:34%;padding:11px 0;border-bottom:1px solid ' + MAIL_COLOURS.rule + ';font-family:' + MAIL_FONT + ';font-size:14px;color:' + MAIL_COLOURS.soft + ';vertical-align:top;">' + escapeHtml_(item[0]) + '</td>' +
      '<td style="padding:11px 0;border-bottom:1px solid ' + MAIL_COLOURS.rule + ';font-family:' + MAIL_FONT + ';font-size:15px;color:' + MAIL_COLOURS.ink + ';word-break:break-word;">' + item[1] + '</td>' +
      '</tr>';
  }).join('') + '</table>';
}

// A numbered list as a table, so the numbers line up in every mail app.
function stepList_(lines) {
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + lines.map(function (line, i) {
    return '<tr><td valign="top" style="width:30px;padding:0 0 10px 0;font-family:' + MAIL_FONT + ';font-size:15px;font-weight:bold;color:' + MAIL_COLOURS.deep + ';">' + (i + 1) + '.</td>' +
      '<td style="padding:0 0 10px 0;font-family:' + MAIL_FONT + ';font-size:15px;line-height:1.6;color:' + MAIL_COLOURS.ink + ';">' + escapeHtml_(line) + '</td></tr>';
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

// A full-width button row. Filled when bg is set, outlined otherwise (border colour in the last argument).
function actionButton_(label, href, bg, textColour, border) {
  var outline = border ? 'border:2px solid ' + border + ';' : '';
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:10px;">' +
    '<tr><td align="center" bgcolor="' + bg + '" style="background:' + bg + ';border-radius:12px;' + outline + '">' +
    '<a href="' + escapeHtml_(href) + '" style="display:block;padding:15px 20px;font-family:' + MAIL_FONT + ';font-size:17px;font-weight:bold;color:' + textColour + ';text-decoration:none;">' +
    escapeHtml_(label) + '</a></td></tr></table>';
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
