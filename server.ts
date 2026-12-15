import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import { handleContactSubmission, handleProjectSubmission } from "./server/sheetsBackend.ts";
import {
  buildStructuredDataGraph,
  getRouteSeoMeta,
  normalizeRoutePath,
  OG_IMAGE_URL,
  ROUTE_SEO_MAP,
} from "./src/lib/seoConfig.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function isKnownAppRoute(rawPath: string): boolean {
  const clean = normalizeRoutePath(rawPath);
  return Boolean(ROUTE_SEO_MAP[clean]);
}

function injectRouteSeoIntoHtml(html: string, reqPath: string): string {
  const meta = getRouteSeoMeta(reqPath);
  const titleEscaped = escapeHtmlText(meta.title);
  const titleAttr = escapeHtmlAttr(meta.title);
  const descAttr = escapeHtmlAttr(meta.description);
  const canonicalAttr = escapeHtmlAttr(meta.canonical);
  const robotsAttr = escapeHtmlAttr(meta.robots);
  const ogImageAttr = escapeHtmlAttr(OG_IMAGE_URL);
  const jsonLd = JSON.stringify(buildStructuredDataGraph(reqPath)).replace(
    /<\/script/gi,
    "<\\/script",
  );

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleEscaped}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="description" content="${descAttr}" />`,
    )
    .replace(
      /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="robots" content="${robotsAttr}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalAttr}" />`,
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="en"\s+href="[\s\S]*?"\s*\/?>/i,
      `<link rel="alternate" hreflang="en" href="${canonicalAttr}" />`,
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[\s\S]*?"\s*\/?>/i,
      `<link rel="alternate" hreflang="x-default" href="${canonicalAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:title" content="${titleAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:description" content="${descAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:image" content="${ogImageAttr}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="twitter:title" content="${titleAttr}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="twitter:description" content="${descAttr}" />`,
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="twitter:image" content="${ogImageAttr}" />`,
    )
    .replace(
      /<script\s+id="zivdev-structured-data"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script id="zivdev-structured-data" type="application/ld+json">${jsonLd}</script>`,
    );
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === "production";

  // Security: Remove Express signature and trust immediate reverse proxy
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  const cspDirectives = isProd
    ? "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https: blob:; connect-src 'self' https://*.supabase.co wss://*.supabase.co https://wa.me; frame-ancestors 'self' https://aistudio.google.com https://*.google.com https://*.googleusercontent.com https://*.usercontent.goog https://*.ai.studio; base-uri 'self'; object-src 'none'; form-action 'self' https://wa.me;"
    : "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https: blob:; connect-src 'self' https://*.supabase.co wss://*.supabase.co https://wa.me ws: wss:; frame-ancestors 'self' https://aistudio.google.com https://*.google.com https://*.googleusercontent.com https://*.usercontent.goog https://*.ai.studio; base-uri 'self'; object-src 'none'; form-action 'self' https://wa.me;";

  // Security: Global HTTP Response Headers (Baseline Security Checklist)
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader(
      "Permissions-Policy",
      "camera=(), microphone=(), geolocation=(), browsing-topics=()",
    );
    if (isProd) {
      res.setHeader("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
    }
    res.setHeader("Content-Security-Policy", cspDirectives);
    next();
  });

  // Security: Block direct HTTP access to dotfiles, backups, server source, and internal schemas
  const BLOCKED_SENSITIVE_PATH =
    /^\/(\.env.*|\.git(?:\/|$)|data(?:\/|$)|server(?:\/|$)|supabase(?:\/|$)|supabase_schema\.sql$|google-apps-script(?:\/|$)|api\/_)/i;
  app.use((req, res, next) => {
    if (BLOCKED_SENSITIVE_PATH.test(req.path)) {
      return res.status(404).type("text/plain").send("Not Found");
    }
    next();
  });

  // SEO: Normalize trailing slashes on non-root page routes (301 permanent redirect)
  app.use((req, res, next) => {
    if (
      req.method === "GET" &&
      req.path.length > 1 &&
      req.path.endsWith("/") &&
      !req.path.startsWith("/api/")
    ) {
      const target = req.path.slice(0, -1);
      const query = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
      return res.redirect(301, `${target}${query}`);
    }
    next();
  });

  // Security: Safe payload limits (prevent memory exhaustion DoS)
  app.use(express.json({ limit: "100kb" }));
  app.use(express.urlencoded({ extended: true, limit: "100kb" }));

  // In-memory sliding window rate limiter for form endpoints with bounded capacity
  const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
  const MAX_RATE_LIMIT_ENTRIES = 5000;
  const checkRateLimit = (ip: string, maxRequests = 6, windowMs = 10 * 60 * 1000): boolean => {
    const now = Date.now();
    const entry = rateLimitMap.get(ip);
    if (!entry || now > entry.resetAt) {
      if (rateLimitMap.size >= MAX_RATE_LIMIT_ENTRIES) {
        for (const [key, item] of rateLimitMap.entries()) {
          if (now > item.resetAt) {
            rateLimitMap.delete(key);
          }
        }
        if (rateLimitMap.size >= MAX_RATE_LIMIT_ENTRIES) {
          const oldestKey = rateLimitMap.keys().next().value;
          if (oldestKey !== undefined) {
            rateLimitMap.delete(oldestKey);
          }
        }
      }
      rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
      return true;
    }
    if (entry.count >= maxRequests) {
      return false;
    }
    entry.count += 1;
    return true;
  };

  // Clean stale rate limit entries every 15 minutes
  const cleanupTimer = setInterval(
    () => {
      const now = Date.now();
      for (const [ip, entry] of rateLimitMap.entries()) {
        if (now > entry.resetAt) {
          rateLimitMap.delete(ip);
        }
      }
    },
    15 * 60 * 1000,
  );
  cleanupTimer.unref();

  // ============================================================================
  // SECURE SERVER-SIDE FORM SUBMISSION API ROUTES
  // The frontend calls ONLY these endpoints.
  // ============================================================================

  // FORM 1: "Send Us a Message"
  app.post("/api/contact", async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    if (!checkRateLimit(clientIp, 6, 10 * 60 * 1000)) {
      return res.status(429).json({
        success: false,
        message:
          "Too many submission attempts. Please wait a few minutes or reach out via WhatsApp.",
      });
    }

    try {
      const result = await handleContactSubmission(req.body);
      res.status(result.status || (result.success ? 200 : 400)).json({
        success: result.success,
        message: result.message,
      });
    } catch (err: unknown) {
      console.error("[API] Error in /api/contact:", err instanceof Error ? err.name : "Unknown");
      res.status(500).json({
        success: false,
        message: "An internal server error occurred while processing your request.",
      });
    }
  });

  // FORM 2: "Start a Project"
  app.post("/api/start-project", async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    if (!checkRateLimit(clientIp, 6, 10 * 60 * 1000)) {
      return res.status(429).json({
        success: false,
        message:
          "Too many submission attempts. Please wait a few minutes or reach out via WhatsApp.",
      });
    }

    try {
      const result = await handleProjectSubmission(req.body);
      res.status(result.status || (result.success ? 200 : 400)).json({
        success: result.success,
        message: result.message,
      });
    } catch (err: unknown) {
      console.error(
        "[API] Error in /api/start-project:",
        err instanceof Error ? err.name : "Unknown",
      );
      res.status(500).json({
        success: false,
        message: "An internal server error occurred while processing your project brief.",
      });
    }
  });

  // API Health check (minimal non-fingerprinting payload)
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
    });
  });

  // ============================================================================
  // FRONTEND INTEGRATION (Vite Middleware in dev / Static files in production)
  // ============================================================================
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      const templateHtmlPath = path.join(distPath, "index.html");
      const baseTemplateHtml = fs.existsSync(templateHtmlPath)
        ? fs.readFileSync(templateHtmlPath, "utf8")
        : "";

      app.use(
        express.static(distPath, {
          index: false,
          maxAge: "30d",
          setHeaders(res, filePath) {
            if (filePath.endsWith(".html")) {
              res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
            }
          },
        }),
      );

      app.get("*", (req, res) => {
        if (!baseTemplateHtml) {
          return res.status(404).type("text/plain").send("Not Found");
        }
        const statusCode = isKnownAppRoute(req.path) ? 200 : 404;
        const seoHtml = injectRouteSeoIntoHtml(baseTemplateHtml, req.path);
        res.status(statusCode).setHeader("Content-Type", "text/html; charset=utf-8").send(seoHtml);
      });
    } else {
      console.warn("Dist folder not found. Please run 'npm run build' first.");
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(
      `Server listening on http://0.0.0.0:${PORT} [${isProd ? "production" : "development"}]`,
    );
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
