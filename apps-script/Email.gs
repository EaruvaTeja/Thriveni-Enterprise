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

// Plan 18.4 step 5 and the email body. Only escaped user text reaches the HTML.
function buildLeadEmail_(lead) {
  var serviceLabel = SERVICE_LABELS[lead.service] || 'Other';
  var location = lead.location ? String(lead.location) : 'Location not given';
  var subject = 'New enquiry: ' + serviceLabel + ' | ' + String(lead.name) + ' | ' + location;
  var received = Utilities.formatDate(new Date(lead.received), 'Asia/Kolkata', 'dd MMM yyyy, HH:mm') + ' IST';
  var props = PropertiesService.getScriptProperties();
  var sheetLink = 'https://docs.google.com/spreadsheets/d/' + props.getProperty('SHEET_ID') + '/edit';
  var phone = lead.phone;
  var waLink = 'https://wa.me/91' + phone;

  var rows = [
    ['Name', lead.name], ['Phone', phone], ['Email', lead.email || 'Not given'],
    ['Service', serviceLabel], ['Location', lead.location || 'Not given'],
    ['Message', lead.message || 'Not given'], ['Came from', lead.source]
  ];

  var tableRows = rows.map(function (r) {
    return '<tr><td style="padding:6px 12px 6px 0;color:#47564F;">' + escapeHtml_(r[0]) + '</td>' +
      '<td style="padding:6px 0;color:#0F1D18;">' + escapeHtml_(r[1]).replace(/\n/g, '<br>') + '</td></tr>';
  }).join('');

  var html = '<div style="font-family:Arial,sans-serif;color:#0F1D18;max-width:560px;">' +
    '<h2 style="margin:0 0 8px;">New website enquiry</h2>' +
    '<p style="margin:0 0 16px;color:#47564F;">Lead ID ' + escapeHtml_(lead.leadId) + ' · ' + escapeHtml_(received) + '</p>' +
    '<table style="border-collapse:collapse;width:100%;">' + tableRows + '</table>' +
    '<p style="margin:20px 0 0;">' +
    button_('Call ' + phone, 'tel:+91' + phone) + ' ' +
    button_('WhatsApp the customer', waLink) + ' ' +
    button_('Open sheet', sheetLink) +
    '</p></div>';

  var text = 'New website enquiry\n' +
    'Lead ID: ' + lead.leadId + '\n' + received + '\n\n' +
    rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') + '\n\n' +
    'Call: +91' + phone + '\nWhatsApp: ' + waLink + '\nSheet: ' + sheetLink + '\n';

  var mail = { to: props.getProperty('NOTIFY_TO'), subject: subject, body: text, htmlBody: html };
  if (lead.email) mail.replyTo = lead.email;
  return mail;
}

function button_(label, href) {
  return '<a href="' + escapeHtml_(href) + '" style="display:inline-block;margin:0 8px 8px 0;padding:10px 16px;' +
    'background:#1D6B45;color:#FDFEFB;text-decoration:none;border-radius:8px;">' + escapeHtml_(label) + '</a>';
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
