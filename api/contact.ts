import {
  supabaseServer,
  sanitizeText,
  setCorsHeaders,
  isRateLimited,
  getTrustedClientIp,
  isPlainString,
} from "./_supabase";

interface ServerlessRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  body?: unknown;
}

interface ServerlessResponse {
  setHeader?: (key: string, value: string) => void;
  status: (code: number) => { json: (data: unknown) => void };
}

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const PHONE_REGEX = /^[+0-9\s\-()]{8,25}$/;

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  setCorsHeaders(req, res);

  if (req.method === "OPTIONS") {
    return res.status(200).json({ status: "ok" });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method Not Allowed" });
  }

  const clientIp = getTrustedClientIp(req);

  if (isRateLimited(clientIp, 6, 10 * 60 * 1000)) {
    return res.status(429).json({
      success: false,
      message: "Too many submission attempts. Please wait a few minutes or reach out on WhatsApp.",
    });
  }

  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: "Invalid request payload.",
    });
  }

  try {
    const body = req.body as Record<string, unknown>;

    // Anti-spam Honeypot Check (Hidden from legitimate humans)
    const honeypot = sanitizeText(body.website_hp || body.hp_token, 200);
    if (honeypot) {
      return res.status(200).json({
        success: true,
        message: "Thank you! Your message has been received.",
      });
    }

    // Strict type validation to reject objects/arrays (blocks NoSQL/type confusion payloads)
    if (
      !isPlainString(body.name) ||
      !isPlainString(body.businessName) ||
      !isPlainString(body.email) ||
      !isPlainString(body.phone)
    ) {
      return res.status(400).json({
        success: false,
        message: "Required contact fields must be valid text values.",
      });
    }

    const name = sanitizeText(body.name, 100);
    const businessName = sanitizeText(body.businessName, 100);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 25);
    const projectType = isPlainString(body.projectType)
      ? sanitizeText(body.projectType, 100) || "Business Website"
      : "Business Website";
    const rawInvestment = body.investmentPreference ?? body.budget;
    const investmentPreference = isPlainString(rawInvestment)
      ? sanitizeText(rawInvestment, 100) || "Online Presence Package (₹5,999)"
      : "Online Presence Package (₹5,999)";
    const rawDetails = body.projectBrief ?? body.projectDetails ?? body.message;
    const projectDetails = isPlainString(rawDetails) ? sanitizeText(rawDetails, 3000) : "";

    if (!name || name.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid full name (minimum 2 characters).",
      });
    }
    if (!businessName || businessName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please enter your business or brand name.",
      });
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid, well-formed email address.",
      });
    }
    if (!phone || !PHONE_REGEX.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid contact or WhatsApp phone number (8-25 characters).",
      });
    }
    if (
      rawDetails !== undefined &&
      rawDetails !== null &&
      (!isPlainString(rawDetails) || projectDetails.length < 10)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide brief project details (minimum 10 characters).",
      });
    }

    // 1. Insert into dedicated contact_messages table
    const { error: contactErr } = await supabaseServer.from("contact_messages").insert({
      name,
      business_name: businessName,
      email,
      phone,
      project_type: projectType,
      investment_preference: investmentPreference,
      project_details: projectDetails || null,
      status: "new",
    });

    if (contactErr) {
      console.error("[Vercel API] Error inserting contact message:", contactErr.code);
      return res.status(500).json({
        success: false,
        message: "Failed to save message. Please try again or reach out on WhatsApp.",
      });
    }

    // 2. Mirror into unified leads table (non-blocking)
    try {
      await supabaseServer.from("leads").insert({
        form_type: "contact",
        name,
        business_name: businessName,
        email,
        phone,
        project_type: projectType,
        investment_preference: investmentPreference,
        project_details: projectDetails || null,
        status: "new",
      });
    } catch {
      // non-critical mirror
    }

    return res.status(200).json({
      success: true,
      message:
        "Thank you! Your message has been received successfully. We will get back to you shortly.",
    });
  } catch (err: unknown) {
    console.error(
      "[Vercel API] Exception in /api/contact:",
      err instanceof Error ? err.name : "Unknown",
    );
    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred. Please try again or reach out on WhatsApp.",
    });
  }
}
