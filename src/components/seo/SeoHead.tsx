import { useEffect } from "react";
import { getRouteSeoMeta, OG_IMAGE_URL } from "@/lib/seoConfig";

interface SeoHeadProps {
  currentPath: string;
}

function upsertMeta(selectorAttr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${selectorAttr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(selectorAttr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let link = document.head.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    if (hreflang) link.setAttribute("hreflang", hreflang);
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function SeoHead({ currentPath }: SeoHeadProps) {
  useEffect(() => {
    const meta = getRouteSeoMeta(currentPath);

    document.title = meta.title;
    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "robots", meta.robots);

    upsertLink("canonical", meta.canonical);
    upsertLink("alternate", meta.canonical, "en");
    upsertLink("alternate", meta.canonical, "x-default");

    upsertMeta("property", "og:type", meta.ogType);
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", meta.canonical);
    upsertMeta("property", "og:image", OG_IMAGE_URL);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", OG_IMAGE_URL);
  }, [currentPath]);

  return null;
}

export default SeoHead;
