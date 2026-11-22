import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || "https://ydodkggouwxfywsrvbat.supabase.co";
const SUPABASE_KEY =
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlkb2RrZ2dvdXd4Znl3c3J2YmF0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE0NzQ2NTEsImV4cCI6MjEwNzA1MDY1MX0.psDxwrVhNW5QPujFloUT7JD4DoITVh2G5nqIxcC89Tc";

export function cleanSupabaseUrl(url: string): string {
  const trimmed = (url || "").trim();
  if (!trimmed) return "https://ydodkggouwxfywsrvbat.supabase.co";
  const match = trimmed.match(/\/project\/([a-z0-9_-]+)/i);
  if (match && match[1]) {
    return `https://${match[1]}.supabase.co`;
  }
  return trimmed;
}

export const supabaseServer = createClient(cleanSupabaseUrl(SUPABASE_URL), SUPABASE_KEY);

const ALLOWED_ORIGIN_PATTERNS = [
  /^https?:\/\/localhost(:\d+)?$/,
  /^https?:\/\/127\.0\.0\.1(:\d+)?$/,
  /^https:\/\/[a-z0-9-]+\.vercel\.app$/,
  /^https:\/\/(www\.)?zivdev\.(com|in|dev)$/,
  /^https:\/\/ais-(?:dev|pre)-[a-z0-9-]+(?:\.[a-z0-9-]+)*\.run\.app$/,
];

export function setCorsHeaders(
  req: { headers?: Record<string, string | string[] | undefined> },
  res: { setHeader?: (k: string, v: string) => void },
) {
  if (typeof res?.setHeader !== "function") return;

  const rawOrigin = req?.headers?.origin;
  const origin = Array.isArray(rawOrigin) ? rawOrigin[0] : rawOrigin;

  if (origin) {
    const isAllowed = ALLOWED_ORIGIN_PATTERNS.some((pattern) => pattern.test(origin));
    if (isAllowed) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
    }
  }

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("X-Content-Type-Options", "nosniff");
}

/**
 * Extracts the client IP from platform-trusted proxy headers without trusting
 * client-controlled leading entries in X-Forwarded-For.
 */
export function getTrustedClientIp(req: {
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}): string {
  const vercelForwarded = req.headers?.["x-vercel-forwarded-for"];
  if (vercelForwarded) {
    const val = Array.isArray(vercelForwarded) ? vercelForwarded[0] : vercelForwarded;
    const parts = String(val)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }

  const realIp = req.headers?.["x-real-ip"];
  if (realIp) {
    const val = Array.isArray(realIp) ? realIp[0] : realIp;
    const trimmed = String(val).trim();
    if (trimmed) return trimmed;
  }

  const xff = req.headers?.["x-forwarded-for"];
  if (xff) {
    const val = Array.isArray(xff) ? xff[0] : xff;
    const parts = String(val)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }

  return req.socket?.remoteAddress || "unknown";
}

// Global serverless in-memory rate limiter with bounded map size
const serverlessRateMap = new Map<string, { count: number; resetAt: number }>();
const MAX_RATE_MAP_ENTRIES = 5000;

export function isRateLimited(
  clientIp: string,
  maxRequests = 6,
  windowMs = 10 * 60 * 1000,
): boolean {
  const now = Date.now();
  const entry = serverlessRateMap.get(clientIp);

  if (!entry || now > entry.resetAt) {
    if (serverlessRateMap.size >= MAX_RATE_MAP_ENTRIES) {
      for (const [key, item] of serverlessRateMap.entries()) {
        if (now > item.resetAt) {
          serverlessRateMap.delete(key);
        }
      }
      if (serverlessRateMap.size >= MAX_RATE_MAP_ENTRIES) {
        const oldestKey = serverlessRateMap.keys().next().value;
        if (oldestKey !== undefined) {
          serverlessRateMap.delete(oldestKey);
        }
      }
    }
    serverlessRateMap.set(clientIp, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (entry.count >= maxRequests) {
    return true;
  }

  entry.count += 1;
  return false;
}

export function isPlainString(val: unknown): val is string {
  return typeof val === "string";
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

export function sanitizeText(val: unknown, maxLength = 2000): string {
  if (typeof val !== "string") return "";

  let str = stripControlChars(val).trim().slice(0, maxLength);
  // Neutralize CSV/Spreadsheet formula injection
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return str;
}
