// Copies a contact-form enquiry into the private EvokeFlow CRM.
//
// Why this exists: the CRM's /api/inquiries endpoint needs a shared secret.
// A static page cannot hide a secret, so the browser posts here and this
// server-side function adds the secret before forwarding.
//
// Netlify environment variables (website project, server-side only):
//   INQUIRY_API_SECRET  required, same value as the CRM's INQUIRY_API_SECRET
//   CRM_INQUIRY_URL     optional, defaults to the live CRM endpoint below
//
// Web3Forms email delivery is separate and unchanged. If this copy fails,
// the visitor still sees the normal result and the email still arrives.

const DEFAULT_CRM_URL = "https://evokeflow-crm.netlify.app/api/inquiries";

const ALLOWED_ORIGINS = new Set([
  "https://evokecreativecreations.com",
  "https://www.evokecreativecreations.com",
  "http://localhost:8888", // netlify dev
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 120, email: 254, projectType: 80, message: 5000 };

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

function text(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export default async (request) => {
  if (request.method !== "POST") {
    return json(405, { ok: false, error: "Method not allowed" });
  }

  const origin = request.headers.get("origin");
  if (!origin || !ALLOWED_ORIGINS.has(origin)) {
    return json(403, { ok: false, error: "Forbidden" });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json(400, { ok: false, error: "Invalid JSON" });
  }

  // Same hidden honeypot the form already sends to Web3Forms.
  if (body && body.botcheck) {
    return json(200, { ok: true });
  }

  const name = text(body?.name, LIMITS.name);
  const email = text(body?.email, LIMITS.email);
  const projectType = text(body?.project_type, LIMITS.projectType);
  const message = text(body?.message, LIMITS.message);

  if (!name || !message || !EMAIL_REGEX.test(email)) {
    return json(400, { ok: false, error: "Missing or invalid fields" });
  }

  const secret = process.env.INQUIRY_API_SECRET;
  if (!secret) {
    console.error("crm-inquiry: INQUIRY_API_SECRET is not set");
    return json(503, { ok: false, error: "Not configured" });
  }

  const crmUrl = process.env.CRM_INQUIRY_URL || DEFAULT_CRM_URL;

  try {
    const response = await fetch(crmUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-inquiry-secret": secret },
      body: JSON.stringify({
        full_name: name,
        email,
        message: projectType ? `Service: ${projectType}\n\n${message}` : message,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      // Status only: never log the visitor's details or the secret.
      console.error(`crm-inquiry: CRM responded ${response.status}`);
      return json(502, { ok: false, error: "CRM rejected the enquiry" });
    }

    return json(200, { ok: true });
  } catch (error) {
    console.error(`crm-inquiry: CRM request failed (${error?.name || "Error"})`);
    return json(502, { ok: false, error: "CRM unavailable" });
  }
};
