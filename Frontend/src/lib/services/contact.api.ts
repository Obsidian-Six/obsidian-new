import type Contact from "../models/contact.types";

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
 * Saves a lead in the website leads sheet. Never throws, so a problem with the
 * sheet cannot stop a visitor from sending a form.
 */
export async function sendLeadToSheet(lead: SheetLead): Promise<void> {
  if (!LEADS_SHEET_URL) return;
  try {
    await fetch(LEADS_SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...lead, page: window.location.href }),
    });
  } catch (error) {
    console.error("Leads sheet error:", error);
  }
}

/**
 * Handles the submission of the Contact Us form by sending the data via email
 * and to a Google Apps Script endpoint.
 * @param contactUs - The contact us form data.
 */
export async function handleContactUsFormSubmission(
  contactUs: Contact
): Promise<void> {
  return Promise.all([
    sendEmailViaFormSubmit(contactUs),
    sendContactUsToGAS(contactUs),
    sendLeadToSheet({
      form: contactUs.companyName === "Popup Lead" ? "Popup" : "Contact form",
      name: [contactUs.firstName, contactUs.lastName].filter(Boolean).join(" "),
      email: contactUs.email,
      phone: contactUs.phone,
      services: contactUs.selectedServices.join(", "),
      company: contactUs.companyName === "Popup Lead" ? "" : contactUs.companyName || "",
      website: contactUs.companyWebsite || "",
    }),
  ]).then(() => {
    return;
  });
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
 */
export async function recordDocumentAccess(
  email: string,
  documentName: string
): Promise<any> {
  const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const response = await fetch(`${apiBase}/api/documents/access`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ email, documentName }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errMsg = errorData.message || errorData.error || `HTTP error! status: ${response.status}`;
    throw new Error(errMsg);
  }

  return response.json();
}