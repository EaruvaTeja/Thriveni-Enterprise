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
    return { sent: true };
  } catch (err) {
    console.error('lead email failed on row ' + row + ': ' + err);
    var out = claimed.attempts >= MAX_EMAIL_ATTEMPTS ? 'FAILED' : 'PENDING';
    setStatus_(sheet, row, out);
    if (out === 'FAILED') {
      alertDeveloper_('Lead email failed', 'A lead email failed after ' + MAX_EMAIL_ATTEMPTS + ' attempts. Lead ID ' + claimed.leadId + ', row ' + row + '.');
    }
    return { sent: false, reason: 'error' };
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

// Plan 18.4 step 5: the lead email. Built to read well on a phone and on a laptop.
// Colours are the site's own tokens. Buttons are table rows, so Outlook shows them too.
var MAIL_COLOURS = { bg: '#EBEEE8', paper: '#F7F9F5', white: '#FDFEFB', ink: '#0F1D18', soft: '#47564F', deep: '#1D6B45', rule: '#D9DED5', dark: '#0F1D18', muted: '#B9C5BD' };
var MAIL_FONT = 'Arial, Helvetica, sans-serif';

function buildLeadEmail_(lead) {
  var props = PropertiesService.getScriptProperties();
  var serviceLabel = SERVICE_LABELS[lead.service] || 'Other';
  var location = lead.location ? String(lead.location) : 'Location not given';
  var subject = 'New enquiry: ' + serviceLabel + ' | ' + String(lead.name) + ' | ' + location;
  // A hand-typed row can have no Received date (plan 18.4 step 5). Send it anyway, with a plain note instead.
  var when = new Date(lead.received);
  var received = isNaN(when.getTime())
    ? 'Time not recorded'
    : Utilities.formatDate(when, 'Asia/Kolkata', 'dd MMM yyyy, HH:mm') + ' IST';
  var sheetLink = 'https://docs.google.com/spreadsheets/d/' + props.getProperty('SHEET_ID') + '/edit';
  var phone = String(lead.phone);
  var shownPhone = '+91 ' + phone.slice(0, 5) + ' ' + phone.slice(5);
  var waLink = 'https://wa.me/91' + phone;
  var hint = lead.email
    ? 'Reply to this email to answer the customer directly.'
    : 'This customer did not leave an email. Call or WhatsApp them.';
  var message = lead.message ? escapeHtml_(lead.message).replace(/\n/g, '<br>') : 'No message was written.';

  var details = [
    ['Phone', shownPhone],
    ['Email', lead.email || 'Not given'],
    ['Area', lead.location || 'Not given'],
    ['Came from', lead.source]
  ];
  var detailRows = details.map(function (row) {
    return '<tr>' +
      '<td style="padding:12px 0;border-bottom:1px solid ' + MAIL_COLOURS.rule + ';font-family:' + MAIL_FONT + ';font-size:14px;color:' + MAIL_COLOURS.soft + ';width:34%;vertical-align:top;">' + escapeHtml_(row[0]) + '</td>' +
      '<td style="padding:12px 0;border-bottom:1px solid ' + MAIL_COLOURS.rule + ';font-family:' + MAIL_FONT + ';font-size:16px;color:' + MAIL_COLOURS.ink + ';vertical-align:top;word-break:break-word;">' + escapeHtml_(row[1]) + '</td>' +
      '</tr>';
  }).join('');

  var html = '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<style>@media only screen and (max-width:480px){' +
    '.wrap{width:100% !important;border-radius:0 !important;}' +
    '.pad{padding-left:20px !important;padding-right:20px !important;}' +
    '.name{font-size:24px !important;}' +
    '}</style></head>' +
    '<body style="margin:0;padding:0;background:' + MAIL_COLOURS.bg + ';">' +
    '<div style="display:none;max-height:0;overflow:hidden;color:' + MAIL_COLOURS.bg + ';">' +
    escapeHtml_('New enquiry from ' + lead.name + ' for ' + serviceLabel) + '</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' + MAIL_COLOURS.bg + ';">' +
    '<tr><td align="center" style="padding:24px 12px;">' +
    '<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:' + MAIL_COLOURS.white + ';border-radius:16px;">' +

    // Header band
    '<tr><td class="pad" style="background:' + MAIL_COLOURS.dark + ';padding:26px 32px;border-radius:16px 16px 0 0;">' +
    '<div style="font-family:' + MAIL_FONT + ';font-size:13px;color:' + MAIL_COLOURS.muted + ';">Thriveni Enterprise</div>' +
    '<div style="font-family:' + MAIL_FONT + ';font-size:24px;font-weight:bold;color:' + MAIL_COLOURS.paper + ';margin-top:6px;">New website enquiry</div>' +
    '<div style="font-family:' + MAIL_FONT + ';font-size:13px;color:' + MAIL_COLOURS.muted + ';margin-top:8px;">Lead ID ' + escapeHtml_(lead.leadId) + ' · ' + escapeHtml_(received) + '</div>' +
    '</td></tr>' +

    // Name and service
    '<tr><td class="pad" style="padding:28px 32px 8px;">' +
    '<div class="name" style="font-family:' + MAIL_FONT + ';font-size:28px;font-weight:bold;color:' + MAIL_COLOURS.ink + ';">' + escapeHtml_(lead.name) + '</div>' +
    '<div style="margin-top:10px;"><span style="display:inline-block;padding:5px 12px;border-radius:999px;background:' + MAIL_COLOURS.paper + ';border:1px solid ' + MAIL_COLOURS.rule + ';font-family:' + MAIL_FONT + ';font-size:13px;color:' + MAIL_COLOURS.soft + ';">' + escapeHtml_(serviceLabel) + '</span></div>' +
    '</td></tr>' +

    // Action buttons, one per row so they stack on a phone
    '<tr><td class="pad" style="padding:20px 32px 8px;">' +
    actionButton_('Call ' + shownPhone, 'tel:+91' + phone, MAIL_COLOURS.deep, MAIL_COLOURS.white, null) +
    actionButton_('WhatsApp the customer', waLink, MAIL_COLOURS.white, MAIL_COLOURS.ink, MAIL_COLOURS.ink) +
    actionButton_('Open the sheet', sheetLink, MAIL_COLOURS.white, MAIL_COLOURS.ink, MAIL_COLOURS.ink) +
    '</td></tr>' +

    // Details
    '<tr><td class="pad" style="padding:20px 32px 4px;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' +
    '<tr><td colspan="2" style="padding-bottom:6px;border-bottom:2px solid ' + MAIL_COLOURS.ink + ';font-family:' + MAIL_FONT + ';font-size:14px;font-weight:bold;color:' + MAIL_COLOURS.ink + ';">Details</td></tr>' +
    detailRows +
    '</table></td></tr>' +

    // Message
    '<tr><td class="pad" style="padding:20px 32px 8px;">' +
    '<div style="font-family:' + MAIL_FONT + ';font-size:14px;font-weight:bold;color:' + MAIL_COLOURS.ink + ';margin-bottom:10px;">Message</div>' +
    '<div style="background:' + MAIL_COLOURS.paper + ';border-left:3px solid ' + MAIL_COLOURS.deep + ';border-radius:8px;padding:16px 18px;font-family:' + MAIL_FONT + ';font-size:16px;line-height:1.5;color:' + MAIL_COLOURS.ink + ';word-break:break-word;">' + message + '</div>' +
    '</td></tr>' +

    // Footer
    '<tr><td class="pad" style="padding:20px 32px 28px;font-family:' + MAIL_FONT + ';font-size:13px;line-height:1.5;color:' + MAIL_COLOURS.soft + ';">' +
    escapeHtml_(hint) +
    '</td></tr>' +

    '</table></td></tr></table></body></html>';

  var text = 'New website enquiry\n' +
    'Lead ID: ' + lead.leadId + '\n' + received + '\n\n' +
    'Name: ' + lead.name + '\n' +
    'Service: ' + serviceLabel + '\n' +
    'Phone: ' + shownPhone + '\n' +
    'Email: ' + (lead.email || 'Not given') + '\n' +
    'Area: ' + (lead.location || 'Not given') + '\n' +
    'Came from: ' + lead.source + '\n\n' +
    'Message:\n' + (lead.message || 'No message was written.') + '\n\n' +
    'Call: +91' + phone + '\nWhatsApp: ' + waLink + '\nSheet: ' + sheetLink + '\n\n' +
    hint + '\n';

  var mail = { to: props.getProperty('NOTIFY_TO'), subject: subject, body: text, htmlBody: html };
  if (lead.email) mail.replyTo = lead.email;
  return mail;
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
