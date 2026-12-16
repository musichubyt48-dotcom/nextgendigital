import {
  buildStructuredDataGraph,
  getRouteSeoMeta,
  normalizeRoutePath,
  OG_IMAGE_URL,
  ROUTE_SEO_MAP,
} from "./seoConfig.ts";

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

export function isKnownAppRoute(rawPath: string): boolean {
  const clean = normalizeRoutePath(rawPath);
  return Boolean(ROUTE_SEO_MAP[clean]);
}

export function injectRouteSeoIntoHtml(html: string, reqPath: string): string {
  const meta = getRouteSeoMeta(reqPath);
  const titleEscaped = escapeHtmlText(meta.title);
  const titleAttr = escapeHtmlAttr(meta.title);
  const descAttr = escapeHtmlAttr(meta.description);
  const canonicalAttr = escapeHtmlAttr(meta.canonical);
  const robotsAttr = escapeHtmlAttr(meta.robots);
  const ogTypeAttr = escapeHtmlAttr(meta.ogType);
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
      /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:type" content="${ogTypeAttr}" />`,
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
      /<meta\s+property="og:image:alt"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:image:alt" content="${titleAttr}" />`,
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
