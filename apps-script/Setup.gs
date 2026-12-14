// Run these by hand from the Apps Script editor (DEVELOPER 9.3). Nothing here runs on a visitor's request.

// Creates the Leads tab with its headers, if they are missing (plan 18.3). The old tab is never touched.
function setupSheet() {
  var props = PropertiesService.getScriptProperties();
  var book = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
  var tabName = props.getProperty('SHEET_TAB') || 'Leads';
  var sheet = book.getSheetByName(tabName) || book.insertSheet(tabName);

  if (sheet.getLastRow() === 0 || String(sheet.getRange(1, 1).getValue()) !== LEADS_HEADERS[0]) {
    sheet.getRange(1, 1, 1, LEADS_HEADERS.length).setValues([LEADS_HEADERS]);
  }
  sheet.setFrozenRows(1);
  sheet.getRange(2, COL.PHONE, sheet.getMaxRows() - 1, 1).setNumberFormat('@');

  // Follow-up column: a fixed list, as plan 18.3 names it.
  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['New', 'Contacted', 'Quoted', 'Won', 'Lost'], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, COL.FOLLOW_UP, sheet.getMaxRows() - 1, 1).setDataValidation(rule);
  SpreadsheetApp.flush();
  console.log('Leads tab ready');
}

// Installs one time trigger that runs retryPendingEmails every 5 minutes (plan 18.4), replacing any old one.
function installTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    if (trigger.getHandlerFunction() === 'retryPendingEmails') ScriptApp.deleteTrigger(trigger);
  });
  ScriptApp.newTrigger('retryPendingEmails').timeBased().everyMinutes(5).create();
  console.log('retry trigger installed');
}

// Sends one plain test email to NOTIFY_TO, to check the mail path before a real lead arrives.
function sendTestEmail() {
  var to = PropertiesService.getScriptProperties().getProperty('NOTIFY_TO');
  if (!to) throw new Error('NOTIFY_TO is not set');
  MailApp.sendEmail({
    to: to,
    subject: 'Test: Thriveni lead script',
    body: 'If you can read this, the lead script can send email. No lead was saved.'
  });
  console.log('test email sent');
}
