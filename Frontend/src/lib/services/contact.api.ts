import type Contact from "../models/contact.types";
import { trackMeta } from "../meta-pixel";

// Web app URL of the script in the "Obsidian Six - Website Leads" Google Sheet.
// The Free Audit page has its own copy: LEAD_WEBHOOK in public/ai-business-audit.html.
const LEADS_SHEET_URL = "https://script.google.com/macros/s/AKfycbxI2yUyDpVA3YwvIIXw1gl9ruYeZnKHXyDAD4QkoIkoo5XGMjpSVJ14SmjFqF3rqYPp/exec";

interface SheetLead {
  form: string;
  name?: string;
  email: string;
  phone?: string;
  services?: string;
  company?: string;
  website?: string;
}

/**
 * Saves a lead in the website leads sheet, which also emails a copy to info@.
 * Returns true when the lead was saved and emailed. Never throws.
 */
export async function sendLeadToSheet(lead: SheetLead): Promise<boolean> {
  try {
    // text/plain avoids a CORS preflight, which Apps Script does not answer.
    const response = await fetch(LEADS_SHEET_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...lead, page: window.location.href }),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    return result.ok === true && result.emailed === true;
  } catch (error) {
    console.error("Leads sheet error:", error);
    return false;
  }
}

/**
 * Handles the submission of the Contact Us form. The leads sheet saves and emails
 * the lead. FormSubmit is only the backup, because it can hang without answering.
 * @param contactUs - The contact us form data.
 */
export async function handleContactUsFormSubmission(
  contactUs: Contact
): Promise<void> {
  // The older sheet. Not awaited, so it cannot hold up the visitor.
  sendContactUsToGAS(contactUs).catch((error) => console.error("Old sheet error:", error));

  const isPopup = contactUs.companyName === "Popup Lead";
  const sent = await sendLeadToSheet({
    form: isPopup ? "Popup" : "Contact form",
    name: [contactUs.firstName, contactUs.lastName].filter(Boolean).join(" "),
    email: contactUs.email,
    phone: contactUs.phone,
    services: contactUs.selectedServices.join(", "),
    company: isPopup ? "" : contactUs.companyName || "",
    website: contactUs.companyWebsite || "",
  });
  if (!sent) await sendEmailViaFormSubmit(contactUs);
  // Only reached when the lead was delivered. A failed backup email throws above.
  trackMeta("Lead", isPopup ? "Popup" : "Website form");
}

/**
 * Sends the contact us form data via FormSubmit email service.
 * @param contactUs - The contact us form data.
 */
async function sendEmailViaFormSubmit(contactUs: Contact): Promise<void> {
  const ENQUIRY_EMAIL = "info@obsidiansix.com";
  const submitUrl = `https://formsubmit.co/ajax/${encodeURIComponent(
    ENQUIRY_EMAIL
  )}`;
  return fetch(submitUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      "First Name": contactUs.firstName || "",
      "Last Name": contactUs.lastName || "",
      Email: contactUs.email,
      Phone: contactUs.phone,
      "Selected Services": contactUs.selectedServices.join(", "),
      "Company Name": contactUs.companyName || "",
      "Company Website": contactUs.companyWebsite || "",
    }),
    signal: AbortSignal.timeout(10000),
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Error sending email: ${response.statusText}`);
    }
    return;
  });
}

/**
 * Sends the contact us form data to a Google Apps Script endpoint.
 * @param contactUs - The contact us form data.
 */
async function sendContactUsToGAS(contactUs: Contact): Promise<void> {
  const GAS_URL = "https://script.google.com/macros/s/AKfycbxhC9mLnxZlR7yYogl8QvOjbkmTQnhfXujETMNx4m2lmKAa2F5Q3ZIcVJlY9WkCCzH7/exec";
  
  await fetch(GAS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    mode: "no-cors", 
    body: JSON.stringify({
      sheet: "Contact Us", // This MUST match your Spreadsheet tab name
      firstName: contactUs.firstName || "",
      lastName: contactUs.lastName || "",
      email: contactUs.email,
      phone: contactUs.phone,
      selectedServices: contactUs.selectedServices.join(", "),
      companyName: contactUs.companyName || "",
      companyWebsite: contactUs.companyWebsite || "",
    }),
  });
}

/**
 * Sends a POST request to log gated document access in the Express Backend and trigger email alerts.
 * @param email - User's email address.
 * @param documentName - Name of the document accessed (e.g., 'task1.pdf').
 * @param phone - User's phone number.
 */
export async function recordDocumentAccess(
  email: string,
  documentName: string,
  phone: string = ""
): Promise<any> {
  const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const response = await fetch(`${apiBase}/api/documents/access`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ email, documentName, phone }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errMsg = errorData.message || errorData.error || `HTTP error! status: ${response.status}`;
    throw new Error(errMsg);
  }

  return response.json();
}