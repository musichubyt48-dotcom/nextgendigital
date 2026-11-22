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

    // Anti-spam Honeypot Check
    const honeypot = sanitizeText(body.website_hp || body.hp_token, 200);
    if (honeypot) {
      return res.status(200).json({
        success: true,
        message: "Thank you! Your project brief has been received.",
      });
    }

    const rawPhone = body.phone ?? body.contact;
    if (
      !isPlainString(body.name) ||
      !isPlainString(body.businessName) ||
      !isPlainString(body.email) ||
      !isPlainString(rawPhone)
    ) {
      return res.status(400).json({
        success: false,
        message: "Required project fields must be valid text values.",
      });
    }

    const name = sanitizeText(body.name, 100);
    const businessName = sanitizeText(body.businessName, 100);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(rawPhone, 25);
    const projectType = isPlainString(body.projectType)
      ? sanitizeText(body.projectType, 100) || "Business Website"
      : "Business Website";
    const budgetRange = isPlainString(body.budgetRange)
      ? sanitizeText(body.budgetRange, 100) || "Online Presence Package (₹5,999)"
      : "Online Presence Package (₹5,999)";
    const timeline = isPlainString(body.timeline)
      ? sanitizeText(body.timeline, 100) || "Standard (2–4 Weeks)"
      : "Standard (2–4 Weeks)";

    let businessIntegrations: string | null = null;
    const rawFeatures = body.businessIntegrations ?? body.extraFeatures;
    if (Array.isArray(rawFeatures)) {
      businessIntegrations = rawFeatures
        .slice(0, 20)
        .filter(isPlainString)
        .map((f) => sanitizeText(f, 80))
        .filter(Boolean)
        .join(", ");
    } else if (isPlainString(rawFeatures)) {
      businessIntegrations = sanitizeText(rawFeatures, 500);
    }

    const projectDetails = isPlainString(body.projectDetails)
      ? sanitizeText(body.projectDetails, 4000)
      : "";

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

    // 1. Insert into dedicated project_inquiries table
    const { error: projErr } = await supabaseServer.from("project_inquiries").insert({
      name,
      business_name: businessName,
      email,
      phone,
      project_type: projectType,
      budget_range: budgetRange,
      timeline: timeline,
      business_integrations: businessIntegrations || null,
      project_details: projectDetails || null,
      status: "new",
    });

    if (projErr) {
      console.error("[Vercel API] Error inserting project inquiry:", projErr.code);
      return res.status(500).json({
        success: false,
        message: "Failed to save project brief. Please reach out directly on WhatsApp.",
      });
    }

    // 2. Mirror into unified leads table (non-blocking)
    try {
      await supabaseServer.from("leads").insert({
        form_type: "start-project",
        name,
        business_name: businessName,
        email,
        phone,
        project_type: projectType,
        budget_range: budgetRange,
        timeline: timeline,
        business_integrations: businessIntegrations || null,
        project_details: projectDetails || null,
        status: "new",
      });
    } catch {
      // non-critical mirror
    }

    return res.status(200).json({
      success: true,
      message:
        "Thank you! Your project brief has been submitted successfully. We will prepare your scope and reach out soon.",
    });
  } catch (err: unknown) {
    console.error(
      "[Vercel API] Exception in /api/start-project:",
      err instanceof Error ? err.name : "Unknown",
    );
    return res.status(500).json({
      success: false,
      message: "An internal error occurred while processing your project brief.",
    });
  }
}
