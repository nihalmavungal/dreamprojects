/**
 * Dream Projects — Google Apps Script Web App Receiver
 *
 * Stores validated project enquiries from the Next.js `/api/enquiry` server
 * route directly into a Google Sheet, and optionally saves uploaded requirement
 * documents into a Google Drive folder.
 *
 * Setup steps:
 * 1. Create a Google Sheet and open Extensions -> Apps Script.
 * 2. Paste this file's contents into `Code.gs`.
 * 3. Open Project Settings -> Script Properties and add:
 *    - `SHARED_SECRET` (optional but strongly recommended; match
 *      GOOGLE_APPS_SCRIPT_SHARED_SECRET in your Next.js `.env.local`)
 *    - `SHEET_NAME` (optional; defaults to "Enquiries")
 *    - `DRIVE_FOLDER_ID` (optional; Google Drive folder ID to store uploads)
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the resulting Web App URL into `GOOGLE_APPS_SCRIPT_WEBHOOK_URL`.
 */

const DEFAULT_SHEET_NAME = "Enquiries";

const HEADERS = [
  "Submission ID",
  "Timestamp (UTC)",
  "Full Name",
  "WhatsApp Number",
  "Email",
  "College Name",
  "Department",
  "Project Type",
  "Project Category",
  "Estimated Budget",
  "Expected Completion Date",
  "Reference Project",
  "Project Description",
  "Attachment Name",
  "Attachment Link",
  "Consent Given",
  "Status",
];

function getOrCreateSheet(sheetName) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function saveAttachmentIfProvided(attachment, folderId, submissionId) {
  if (!attachment || !attachment.base64 || !attachment.fileName) {
    return { name: "", url: "" };
  }

  if (!folderId) {
    return { name: attachment.fileName, url: "(DRIVE_FOLDER_ID not configured)" };
  }

  const folder = DriveApp.getFolderById(folderId);
  const bytes = Utilities.base64Decode(attachment.base64);
  const safeName = `${submissionId}_${attachment.fileName.replace(/[^\w.\-]/g, "_")}`;
  const blob = Utilities.newBlob(
    bytes,
    attachment.mimeType || "application/octet-stream",
    safeName
  );
  const file = folder.createFile(blob);
  return { name: safeName, url: file.getUrl() };
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doPost(e) {
  try {
    const props = PropertiesService.getScriptProperties();
    const expectedSecret = props.getProperty("SHARED_SECRET") || "";
    const sheetName = props.getProperty("SHEET_NAME") || DEFAULT_SHEET_NAME;
    const driveFolderId = props.getProperty("DRIVE_FOLDER_ID") || "";

    const body = JSON.parse(e.postData.contents || "{}");

    if (expectedSecret && body.sharedSecret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized request." });
    }

    const submissionId =
      body.submissionId ||
      "DP-" + new Date().toISOString().replace(/\D/g, "").slice(0, 14);
    const timestamp = body.submittedAt || new Date().toISOString();

    const fileMeta = saveAttachmentIfProvided(
      body.attachment,
      driveFolderId,
      submissionId
    );

    const sheet = getOrCreateSheet(sheetName);
    sheet.appendRow([
      submissionId,
      timestamp,
      String(body.fullName || ""),
      "'" + String(body.whatsappNumber || ""),
      String(body.email || ""),
      String(body.collegeName || ""),
      String(body.department || ""),
      String(body.projectType || ""),
      String(body.projectCategory || ""),
      String(body.estimatedBudget || ""),
      String(body.expectedDate || ""),
      String(body.referenceProject || ""),
      String(body.projectDescription || ""),
      fileMeta.name,
      fileMeta.url,
      body.consent ? "Yes" : "No",
      "New",
    ]);

    return jsonResponse({ ok: true, id: submissionId });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? String(err.message) : "Unexpected script error.",
    });
  }
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: "Dream Projects Enquiry Receiver",
  });
}
