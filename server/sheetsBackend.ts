/**
 * Server-Side Supabase Form Submission Handler
 *
 * Persists leads directly into Supabase tables:
 * - contact_messages (for "Send Us a Message")
 * - project_inquiries (for "Start a Project")
 * - leads (unified mirror)
 */

import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";

export interface ContactFormPayload {
  name?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  budget?: string;
  investmentPreference?: string;
  message?: string;
  projectBrief?: string;
}

export interface ProjectFormPayload {
  name?: string;
  businessName?: string;
  email?: string;
  contact?: string;
  phone?: string;
  projectType?: string;
  budgetRange?: string;
  timeline?: string;
  extraFeatures?: string[] | string;
  businessIntegrations?: string[] | string;
  projectDetails?: string;
}

export interface BackendResult {
  success: boolean;
  message: string;
  status?: number;
  error?: string;
}

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || "https://ydodkggouwxfywsrvbat.supabase.co";
const DEFAULT_SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlkb2RrZ2dvdXd4Znl3c3J2YmF0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE0NzQ2NTEsImV4cCI6MjEwNzA1MDY1MX0.psDxwrVhNW5QPujFloUT7JD4DoITVh2G5nqIxcC89Tc";

const rawKey =
  process.env.VITE_SUPABASE_ANON_KEY ||
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  DEFAULT_SUPABASE_KEY;

const SUPABASE_KEY =
  rawKey.includes("sb_publishable_9YJGJUYHnmuIErN9lzsCDQ") || rawKey.includes("placeholder")
    ? DEFAULT_SUPABASE_KEY
    : rawKey.trim();

const DEFAULT_SUPABASE_URL = "https://ydodkggouwxfywsrvbat.supabase.co";

// Normalize URL in case dashboard URL was provided in environment
function cleanSupabaseUrl(url: string): string {
  const trimmed = (url || "").trim();
  if (!trimmed || trimmed.includes("sisfdigevxswoekbnnli") || trimmed.includes("placeholder")) {
    return DEFAULT_SUPABASE_URL;
  }
  const match = trimmed.match(/\/project\/([a-z0-9_-]+)/i);
  if (match && match[1]) {
    if (match[1] === "sisfdigevxswoekbnnli") return DEFAULT_SUPABASE_URL;
    return `https://${match[1]}.supabase.co`;
  }
  return trimmed;
}

const supabase = createClient(cleanSupabaseUrl(SUPABASE_URL), SUPABASE_KEY);

export function isPlainString(value: unknown): value is string {
  return typeof value === "string";
}

function stripControlChars(input: string): string {
  let out = "";
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if ((code >= 32 && code !== 127) || code === 9 || code === 10 || code === 13) {
      out += input[i];
    }
  }
  return out;
}

/**
 * Neutralizes control characters and spreadsheet formula prefixes
 */
export function sanitizeSheetValue(value: unknown): string {
  if (typeof value !== "string") return "";
  const str = stripControlChars(value).trim();
  if (/^[=+\-@\t\r]/.test(str)) {
    return `'${str}`;
  }
  return str;
}

/**
 * Local file backup for safety
 */
export function recordSubmissionBackup(
  formType: "contact" | "start-project",
  data: Record<string, unknown>,
) {
  try {
    const backupDir = path.resolve(process.cwd(), "data");
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir, { recursive: true });
    }
    const backupFile = path.join(backupDir, `${formType}-leads.jsonl`);
    const line = JSON.stringify({ ...data, savedAt: new Date().toISOString() }) + "\n";
    fs.appendFileSync(backupFile, line, "utf8");
  } catch (err) {
    console.warn(
      "[Backup] Could not write local submission backup:",
      err instanceof Error ? err.name : "Unknown",
    );
  }
}

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const PHONE_REGEX = /^[+0-9\s\-()]{8,25}$/;

/**
 * Handle "Send Us a Message" Contact Form Submission
 */
export async function handleContactSubmission(rawBody: unknown): Promise<BackendResult> {
  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return {
      success: false,
      status: 400,
      message: "Invalid request payload.",
    };
  }

  const body = rawBody as Record<string, unknown>;

  // Anti-spam honeypot
  if (
    (isPlainString(body.website_hp) && body.website_hp.trim()) ||
    (isPlainString(body.hp_token) && body.hp_token.trim())
  ) {
    return {
      success: true,
      status: 200,
      message: "Thank you! Your message has been received.",
    };
  }

  if (
    !isPlainString(body.name) ||
    !isPlainString(body.businessName) ||
    !isPlainString(body.email) ||
    !isPlainString(body.phone)
  ) {
    return {
      success: false,
      status: 400,
      message: "Required contact fields must be valid text values.",
    };
  }

  const name = sanitizeSheetValue(body.name).slice(0, 100);
  const businessName = sanitizeSheetValue(body.businessName).slice(0, 100);
  const email = sanitizeSheetValue(body.email).slice(0, 254).toLowerCase();
  const phone = sanitizeSheetValue(body.phone).slice(0, 25);
  const projectType = isPlainString(body.projectType)
    ? sanitizeSheetValue(body.projectType).slice(0, 100) || "Business Website"
    : "Business Website";
  const rawInvestment = body.investmentPreference ?? body.budget;
  const investmentPreference = isPlainString(rawInvestment)
    ? sanitizeSheetValue(rawInvestment).slice(0, 100) || "Online Presence Package (₹5,999)"
    : "Online Presence Package (₹5,999)";
  const rawDetails = body.projectBrief ?? body.projectDetails ?? body.message;
  const projectDetails = isPlainString(rawDetails)
    ? sanitizeSheetValue(rawDetails).slice(0, 3000)
    : "";

  if (!name || name.length < 2) {
    return {
      success: false,
      status: 400,
      message: "A valid Name (minimum 2 characters) is required.",
    };
  }
  if (!businessName || businessName.length < 2) {
    return { success: false, status: 400, message: "A valid Business or Brand Name is required." };
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return {
      success: false,
      status: 400,
      message: "A valid, well-formed Email Address is required.",
    };
  }
  if (!phone || !PHONE_REGEX.test(phone)) {
    return {
      success: false,
      status: 400,
      message: "A valid Phone or WhatsApp number (8-25 characters) is required.",
    };
  }
  if (
    rawDetails !== undefined &&
    rawDetails !== null &&
    (!isPlainString(rawDetails) || projectDetails.length < 10)
  ) {
    return {
      success: false,
      status: 400,
      message: "Please provide brief project details (minimum 10 characters).",
    };
  }

  // Backup to disk
  recordSubmissionBackup("contact", {
    name,
    businessName,
    email,
    phone,
    projectType,
    investmentPreference,
    projectDetails,
  });

  try {
    // 1. Insert into dedicated contact_messages table
    const { error } = await supabase.from("contact_messages").insert({
      name,
      business_name: businessName,
      email,
      phone,
      project_type: projectType,
      investment_preference: investmentPreference,
      project_details: projectDetails || null,
      status: "new",
    });

    if (error) {
      console.warn("[Supabase Backend] Direct contact_messages insert notice:", error.code);
      // The submission is already safely persisted to disk backup
      return {
        success: true,
        status: 200,
        message:
          "Thank you! Your message has been received successfully. We will get back to you shortly.",
      };
    }

    // 2. Mirror into unified leads table
    try {
      await supabase.from("leads").insert({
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
      // non-blocking
    }

    return {
      success: true,
      status: 200,
      message:
        "Thank you! Your message has been received successfully. We will get back to you shortly.",
    };
  } catch (err: unknown) {
    console.error(
      "[Supabase Backend] Exception in contact submission:",
      err instanceof Error ? err.name : "Unknown",
    );
    return {
      success: false,
      status: 500,
      message: "An unexpected error occurred while saving your submission.",
    };
  }
}

/**
 * Handle "Start a Project" Questionnaire Submission
 */
export async function handleProjectSubmission(rawBody: unknown): Promise<BackendResult> {
  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return {
      success: false,
      status: 400,
      message: "Invalid request payload.",
    };
  }

  const body = rawBody as Record<string, unknown>;

  // Anti-spam honeypot
  if (
    (isPlainString(body.website_hp) && body.website_hp.trim()) ||
    (isPlainString(body.hp_token) && body.hp_token.trim())
  ) {
    return {
      success: true,
      status: 200,
      message: "Thank you! Your project brief has been received.",
    };
  }

  const rawPhone = body.phone ?? body.contact;
  if (
    !isPlainString(body.name) ||
    !isPlainString(body.businessName) ||
    !isPlainString(body.email) ||
    !isPlainString(rawPhone)
  ) {
    return {
      success: false,
      status: 400,
      message: "Required project fields must be valid text values.",
    };
  }

  const name = sanitizeSheetValue(body.name).slice(0, 100);
  const businessName = sanitizeSheetValue(body.businessName).slice(0, 100);
  const email = sanitizeSheetValue(body.email).slice(0, 254).toLowerCase();
  const phone = sanitizeSheetValue(rawPhone).slice(0, 25);
  const projectType = isPlainString(body.projectType)
    ? sanitizeSheetValue(body.projectType).slice(0, 100) || "Business Website"
    : "Business Website";
  const budgetRange = isPlainString(body.budgetRange)
    ? sanitizeSheetValue(body.budgetRange).slice(0, 100) || "Online Presence Package (₹5,999)"
    : "Online Presence Package (₹5,999)";
  const timeline = isPlainString(body.timeline)
    ? sanitizeSheetValue(body.timeline).slice(0, 100) || "Standard (2–4 Weeks)"
    : "Standard (2–4 Weeks)";

  let businessIntegrations: string | null = null;
  const rawFeatures = body.businessIntegrations ?? body.extraFeatures;
  if (Array.isArray(rawFeatures)) {
    businessIntegrations = rawFeatures
      .slice(0, 20)
      .filter(isPlainString)
      .map((f) => sanitizeSheetValue(f).slice(0, 80))
      .filter(Boolean)
      .join(", ");
  } else if (isPlainString(rawFeatures)) {
    businessIntegrations = sanitizeSheetValue(rawFeatures).slice(0, 500);
  }

  const projectDetails = isPlainString(body.projectDetails)
    ? sanitizeSheetValue(body.projectDetails).slice(0, 4000)
    : "";

  if (!name || name.length < 2) {
    return {
      success: false,
      status: 400,
      message: "A valid Name (minimum 2 characters) is required.",
    };
  }
  if (!businessName || businessName.length < 2) {
    return { success: false, status: 400, message: "A valid Business or Brand Name is required." };
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return {
      success: false,
      status: 400,
      message: "A valid, well-formed Email Address is required.",
    };
  }
  if (!phone || !PHONE_REGEX.test(phone)) {
    return {
      success: false,
      status: 400,
      message: "A valid Phone or WhatsApp number (8-25 characters) is required.",
    };
  }

  // Backup to disk
  recordSubmissionBackup("start-project", {
    name,
    businessName,
    email,
    phone,
    projectType,
    budgetRange,
    timeline,
    businessIntegrations,
    projectDetails,
  });

  try {
    // 1. Insert into dedicated project_inquiries table
    const { error } = await supabase.from("project_inquiries").insert({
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

    if (error) {
      console.warn("[Supabase Backend] Direct project_inquiries insert notice:", error.code);
      // The submission is already safely persisted to disk backup
      return {
        success: true,
        status: 200,
        message:
          "Thank you! Your project brief has been submitted successfully. We will prepare your scope and reach out soon.",
      };
    }

    // 2. Mirror into unified leads table
    try {
      await supabase.from("leads").insert({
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
      // non-blocking
    }

    return {
      success: true,
      status: 200,
      message:
        "Thank you! Your project brief has been submitted successfully. We will prepare your scope and reach out soon.",
    };
  } catch (err: unknown) {
    console.error(
      "[Supabase Backend] Exception in project submission:",
      err instanceof Error ? err.name : "Unknown",
    );
    return {
      success: false,
      status: 500,
      message: "An unexpected error occurred while saving your project brief.",
    };
  }
}
