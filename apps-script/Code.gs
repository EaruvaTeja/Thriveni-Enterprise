// Thriveni lead script (plan 18.3). Deployed as a web app. Runs as the owner; every request must carry the key.
// Nothing secret lives in this file: the key, sheet ID and addresses are script properties (see Setup.gs).

var LEADS_HEADERS = [
  'Lead ID', 'Received (IST)', 'Name', 'Phone', 'Email', 'Location', 'Service', 'Message', 'Source',
  'Submission ID', 'Email status', 'Attempts', 'Last attempt', 'Follow-up', 'Notes'
];
var COL = { LEAD_ID: 1, RECEIVED: 2, NAME: 3, PHONE: 4, EMAIL: 5, LOCATION: 6, SERVICE: 7, MESSAGE: 8,
  SOURCE: 9, SUBMISSION_ID: 10, STATUS: 11, ATTEMPTS: 12, LAST_ATTEMPT: 13, FOLLOW_UP: 14 };

var SERVICE_IDS = ['solar', 'construction', 'drawings', 'accounts', 'websites', 'other'];
var SOURCE_IDS = ['popup', 'hero', 'header', 'floating', 'services', 'calculator', 'pricing', 'direct'];
// Counted in characters (JavaScript string length), not bytes. The website's own limit in lib/lead-api.ts counts bytes (F22 D-11).
var MAX_BODY_CHARS = 10 * 1024;
var UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Health check only: says the script runs, nothing else.
function doGet() {
  return ContentService.createTextOutput('Thriveni lead script is running.');
}

// Entry point for the website's /api/lead function (plan 18.1 and 18.3).
function doPost(e) {
  var reply;
  try {
    reply = handlePost_(e);
  } catch (err) {
    // Rule 7: details go to the script log, only a code goes back.
    console.error('doPost failed: ' + (err && err.stack ? err.stack : err));
    reply = { ok: false, code: 'SERVER' };
  }
  return jsonOut_(reply);
}

function handlePost_(e) {
  var raw = e && e.postData && e.postData.contents ? e.postData.contents : '';
  if (raw.length > MAX_BODY_CHARS) return { ok: false, code: 'VALIDATION' };

  var body;
  try {
    body = JSON.parse(raw);
  } catch (err) {
    return { ok: false, code: 'VALIDATION' };
  }
  if (!body || typeof body !== 'object') return { ok: false, code: 'VALIDATION' };

  // Every request needs the key (18.3). A wrong or missing key gets only AUTH and no work is done.
  if (!keyMatches_(body.key)) return { ok: false, code: 'AUTH' };

  var checked = validate_(body);
  if (!checked.ok) return { ok: false, code: 'VALIDATION' };
  var lead = checked.lead;

  // Rule 3: one writer at a time. If another request holds the lock, return BUSY; lib/lead-api.ts maps it to UPSTREAM.
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { ok: false, code: 'BUSY' };

  var result;
  try {
    result = saveLead_(lead);
  } finally {
    lock.releaseLock();
  }

  // Email is sent after the lock is released; a failure leaves the row PENDING for the timer (18.4).
  if (result.created) {
    try {
      sendLeadEmail_(result.row);
    } catch (err) {
      console.error('email at once failed: ' + err);
    }
  }
  return { ok: true, id: result.leadId };
}

function keyMatches_(key) {
  var expected = PropertiesService.getScriptProperties().getProperty('API_KEY');
  if (!expected || typeof key !== 'string' || key.length !== expected.length) return false;
  var diff = 0;
  for (var i = 0; i < key.length; i++) diff |= key.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

// Rule 1: validate again with the limits of plan 15.2. Returns clean values or { ok: false }.
function validate_(body) {
  if (body.company_website) return { ok: false }; // trap field must stay empty

  var name = clean_(body.name);
  var phone = normalisePhone_(body.phone);
  var service = typeof body.service === 'string' ? body.service : '';
  var location = clean_(body.location);
  var email = clean_(body.email);
  var message = typeof body.message === 'string' ? body.message.trim() : '';
  var source = typeof body.source === 'string' && body.source ? body.source : 'direct';
  var submissionId = typeof body.submissionId === 'string' ? body.submissionId : '';

  if (name.length < 2 || name.length > 80) return { ok: false };
  if (!phone) return { ok: false };
  if (SERVICE_IDS.indexOf(service) === -1) return { ok: false };
  if (location.length > 100) return { ok: false };
  if (email && (email.length > 120 || !EMAIL_RE.test(email))) return { ok: false };
  if (message.length > 1000) return { ok: false };
  if (SOURCE_IDS.indexOf(source) === -1) return { ok: false };
  if (!UUID_RE.test(submissionId)) return { ok: false };

  return {
    ok: true,
    lead: {
      submissionId: submissionId, name: name, phone: phone, email: email, location: location,
      service: service, message: message, source: source
    }
  };
}

// Phone: spaces, +91 and a leading 0 are accepted and saved as 10 digits (plan 15.2).
function normalisePhone_(value) {
  if (typeof value !== 'string') return '';
  var digits = value.replace(/[\s\-()]/g, '');
  if (digits.indexOf('+91') === 0) digits = digits.slice(3);
  else if (digits.charAt(0) === '0') digits = digits.slice(1);
  return /^[6-9][0-9]{9}$/.test(digits) ? digits : '';
}

function clean_(value) {
  return typeof value === 'string' ? value.replace(/[\r\n\t]+/g, ' ').trim() : '';
}

// Rule 2: text cells that start with a formula character get a leading apostrophe.
function safeText_(value) {
  var text = String(value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

// Rules 4, 5 and 6: skip a repeat submission, store a random ID and a real IST date, flush before unlock.
// Caller holds the script lock.
function saveLead_(lead) {
  var sheet = leadsSheet_();
  var last = sheet.getLastRow();

  if (last >= 2) {
    var ids = sheet.getRange(2, COL.SUBMISSION_ID, last - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      if (ids[i][0] === lead.submissionId) {
        var existing = sheet.getRange(i + 2, COL.LEAD_ID).getValue();
        return { created: false, leadId: existing, row: i + 2 };
      }
    }
  }

  // Rule 5: a real Date, shown in the sheet's own time zone. That must be Asia/Kolkata (File > Settings,
  // DEVELOPER 9.3), because the sheet's time zone is set by hand, not by code.
  var leadId = 'TE-' + Utilities.getUuid().replace(/-/g, '').slice(0, 8).toUpperCase();
  var row = last + 1;
  sheet.getRange(row, COL.PHONE).setNumberFormat('@');
  sheet.getRange(row, COL.RECEIVED).setNumberFormat('yyyy-mm-dd hh:mm:ss');
  sheet.getRange(row, COL.LAST_ATTEMPT).setNumberFormat('yyyy-mm-dd hh:mm:ss');
  sheet.getRange(row, 1, 1, LEADS_HEADERS.length).setValues([[
    leadId,
    new Date(),
    safeText_(lead.name),
    lead.phone,
    safeText_(lead.email),
    safeText_(lead.location),
    lead.service,
    safeText_(lead.message),
    lead.source,
    lead.submissionId,
    'PENDING',
    0,
    '',
    'New',
    ''
  ]]);
  SpreadsheetApp.flush();
  return { created: true, leadId: leadId, row: row };
}

function leadsSheet_() {
  var props = PropertiesService.getScriptProperties();
  var book = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
  var sheet = book.getSheetByName(props.getProperty('SHEET_TAB') || 'Leads');
  if (!sheet) throw new Error('Leads tab missing; run setupSheet');
  return sheet;
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
