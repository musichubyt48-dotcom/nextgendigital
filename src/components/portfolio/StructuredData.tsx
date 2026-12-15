import { useEffect } from "react";
import { buildStructuredDataGraph } from "@/lib/seoConfig";

interface StructuredDataProps {
  currentPath?: string;
}

export function StructuredData({ currentPath = "/" }: StructuredDataProps) {
  useEffect(() => {
    const id = "zivdev-structured-data";
    let script = document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = id;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(buildStructuredDataGraph(currentPath));
  }, [currentPath]);

  return null;
}
