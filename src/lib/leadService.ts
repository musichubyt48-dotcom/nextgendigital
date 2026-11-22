/* eslint-disable @typescript-eslint/no-explicit-any */
import { supabase } from "./supabase";

export interface ContactFormData {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
  website_hp?: string;
}

export interface ProjectFormData {
  name: string;
  businessName: string;
  email: string;
  contact: string;
  projectType: string;
  budgetRange: string;
  timeline: string;
  extraFeatures: string[];
  projectDetails: string;
  website_hp?: string;
}

export interface SubmissionResult {
  success: boolean;
  message: string;
  error?: string;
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
 * Sanitizes input text before saving
 */
export function sanitizeClientValue(value: unknown): string {
  if (value === null || value === undefined) return "";

  return stripControlChars(String(value)).trim();
}

/**
 * Fallback serverless API submission in case client direct connection is blocked
 */
async function fallbackApiSubmit(
  endpoint: string,
  payload: Record<string, unknown>,
): Promise<SubmissionResult | null> {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const contentType = res.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const data = await res.json();
      return {
        success: Boolean(data.success),
        message:
          data.message ||
          (data.success ? "Submission successful." : "Submission could not be completed."),
        error: data.error,
      };
    }
  } catch (err) {
    console.warn(`[Fallback API] Failed calling ${endpoint}:`, err);
  }
  return null;
}

/**
 * Submits "Send Us a Message" contact form directly to Supabase contact_messages table
 */
export async function submitContactForm(data: ContactFormData): Promise<SubmissionResult> {
  // Anti-spam honeypot (bots fill this in, humans never see it)
  if (data.website_hp) {
    return {
      success: true,
      message:
        "Your message has been received successfully! Our team will get back to you shortly.",
    };
  }

  const name = sanitizeClientValue(data.name).slice(0, 100);
  const businessName = sanitizeClientValue(data.businessName).slice(0, 100);
  const email = sanitizeClientValue(data.email).slice(0, 254);
  const phone = sanitizeClientValue(data.phone).slice(0, 25);
  const projectType = sanitizeClientValue(data.projectType).slice(0, 100) || null;
  const investmentPreference = sanitizeClientValue(data.budget).slice(0, 100) || null;
  const projectDetails = sanitizeClientValue(data.message).slice(0, 3000) || null;

  if (!name || !businessName || !email || !phone) {
    return {
      success: false,
      message: "Please fill in all required fields (Name, Business Name, Email, and Phone).",
    };
  }

  try {
    // 1. Primary: Direct Supabase insert
    const { error } = await (supabase as any).from("contact_messages").insert({
      name,
      business_name: businessName,
      email,
      phone,
      project_type: projectType,
      investment_preference: investmentPreference,
      project_details: projectDetails,
      status: "new",
    });

    if (error) {
      console.warn("[Supabase] Direct contact insert error, trying API fallback:", error);
      const fallbackResult = await fallbackApiSubmit("/api/contact", {
        name,
        businessName,
        email,
        phone,
        projectType,
        investmentPreference,
        projectDetails,
      });

      if (fallbackResult && fallbackResult.success) {
        return fallbackResult;
      }

      return {
        success: false,
        message: "Failed to submit message. Please try again or reach out on WhatsApp.",
      };
    }

    // Mirror to unified leads table as backup (non-blocking)
    try {
      await (supabase as any).from("leads").insert({
        form_type: "contact",
        name,
        business_name: businessName,
        email,
        phone,
        project_type: projectType,
        investment_preference: investmentPreference,
        project_details: projectDetails,
        status: "new",
      });
    } catch {
      // Non-critical mirror
    }

    return {
      success: true,
      message:
        "Your message has been received successfully! Our team will get back to you shortly.",
    };
  } catch (err: unknown) {
    console.warn("[Supabase] Exception during direct insert, trying API fallback:", err);
    const fallbackResult = await fallbackApiSubmit("/api/contact", {
      name,
      businessName,
      email,
      phone,
      projectType,
      investmentPreference,
      projectDetails,
    });

    if (fallbackResult && fallbackResult.success) {
      return fallbackResult;
    }

    return {
      success: false,
      message: "An unexpected error occurred. Please try again or contact us directly on WhatsApp.",
    };
  }
}

/**
 * Submits "Start a Project" questionnaire directly to Supabase project_inquiries table
 */
export async function submitProjectForm(data: ProjectFormData): Promise<SubmissionResult> {
  // Anti-spam honeypot (bots fill this in, humans never see it)
  if (data.website_hp) {
    return {
      success: true,
      message:
        "Your project brief has been submitted successfully! We will prepare your proposal and reach out soon.",
    };
  }

  const name = sanitizeClientValue(data.name).slice(0, 100);
  const businessName = sanitizeClientValue(data.businessName).slice(0, 100);
  const email = sanitizeClientValue(data.email).slice(0, 254);
  const phone = sanitizeClientValue(data.contact).slice(0, 25);
  const projectType = sanitizeClientValue(data.projectType).slice(0, 100) || null;
  const budgetRange = sanitizeClientValue(data.budgetRange).slice(0, 100) || null;
  const timeline = sanitizeClientValue(data.timeline).slice(0, 100) || null;
  const businessIntegrations =
    Array.isArray(data.extraFeatures) && data.extraFeatures.length > 0
      ? data.extraFeatures.map((f) => sanitizeClientValue(f).slice(0, 80)).join(", ")
      : null;
  const projectDetails = sanitizeClientValue(data.projectDetails).slice(0, 4000) || null;

  if (!name || !businessName || !email || !phone) {
    return {
      success: false,
      message: "Please fill in all required fields (Name, Business Name, Email, and Phone).",
    };
  }

  try {
    // 1. Primary: Direct Supabase insert
    const { error } = await (supabase as any).from("project_inquiries").insert({
      name,
      business_name: businessName,
      email,
      phone,
      project_type: projectType,
      budget_range: budgetRange,
      timeline: timeline,
      business_integrations: businessIntegrations,
      project_details: projectDetails,
      status: "new",
    });

    if (error) {
      console.warn("[Supabase] Direct project insert error, trying API fallback:", error);
      const fallbackResult = await fallbackApiSubmit("/api/start-project", {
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

      if (fallbackResult && fallbackResult.success) {
        return fallbackResult;
      }

      return {
        success: false,
        message: "Failed to submit project inquiry. Please try again or reach out on WhatsApp.",
      };
    }

    // Mirror to unified leads table as backup (non-blocking)
    try {
      await (supabase as any).from("leads").insert({
        form_type: "start-project",
        name,
        business_name: businessName,
        email,
        phone,
        project_type: projectType,
        budget_range: budgetRange,
        timeline: timeline,
        business_integrations: businessIntegrations,
        project_details: projectDetails,
        status: "new",
      });
    } catch {
      // Non-critical mirror
    }

    return {
      success: true,
      message:
        "Your project brief has been submitted successfully! We will prepare your proposal and reach out soon.",
    };
  } catch (err: unknown) {
    console.warn("[Supabase] Exception during direct insert, trying API fallback:", err);
    const fallbackResult = await fallbackApiSubmit("/api/start-project", {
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

    if (fallbackResult && fallbackResult.success) {
      return fallbackResult;
    }

    return {
      success: false,
      message: "An unexpected error occurred. Please try again or contact us directly on WhatsApp.",
    };
  }
}
