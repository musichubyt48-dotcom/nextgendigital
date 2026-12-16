import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import fs from "node:fs";
import path from "node:path";
import { ROUTE_SEO_MAP } from "./src/lib/seoConfig.ts";
import { injectRouteSeoIntoHtml } from "./src/lib/seoHtmlInjector.ts";

function prerenderRouteSeoHtml(): Plugin {
  return {
    name: "zivdev-prerender-route-seo-html",
    closeBundle() {
      const distDir = path.resolve(process.cwd(), "dist");
      const indexPath = path.join(distDir, "index.html");
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, "utf8");
      for (const routePath of Object.keys(ROUTE_SEO_MAP)) {
        const routeHtml = injectRouteSeoIntoHtml(baseHtml, routePath);
        if (routePath === "/") {
          fs.writeFileSync(indexPath, routeHtml, "utf8");
        } else {
          const slug = routePath.replace(/^\/+/, "");
          const outFile = path.join(distDir, `${slug}.html`);
          fs.mkdirSync(path.dirname(outFile), { recursive: true });
          fs.writeFileSync(outFile, routeHtml, "utf8");
        }
      }
    },
  };
}

export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
  },
  plugins: [react(), tailwindcss(), tsConfigPaths(), prerenderRouteSeoHtml()],
  build: {
    outDir: "dist",
    sourcemap: false,
    cssCodeSplit: true,
    minify: "esbuild",
    target: "es2020",
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          "radix-ui": [
            "@radix-ui/react-accordion",
            "@radix-ui/react-alert-dialog",
            "@radix-ui/react-aspect-ratio",
            "@radix-ui/react-avatar",
            "@radix-ui/react-checkbox",
            "@radix-ui/react-collapsible",
            "@radix-ui/react-context-menu",
            "@radix-ui/react-dialog",
            "@radix-ui/react-dropdown-menu",
            "@radix-ui/react-hover-card",
            "@radix-ui/react-label",
            "@radix-ui/react-menubar",
            "@radix-ui/react-navigation-menu",
            "@radix-ui/react-popover",
            "@radix-ui/react-progress",
            "@radix-ui/react-radio-group",
            "@radix-ui/react-scroll-area",
            "@radix-ui/react-select",
            "@radix-ui/react-separator",
            "@radix-ui/react-slider",
            "@radix-ui/react-slot",
            "@radix-ui/react-switch",
            "@radix-ui/react-tabs",
            "@radix-ui/react-toggle",
            "@radix-ui/react-toggle-group",
            "@radix-ui/react-tooltip",
          ],
          lucide: ["lucide-react"],
          charts: ["recharts"],
          forms: ["react-hook-form", "zod"],
          carousel: ["embla-carousel-react", "vaul"],
          utils: [
            "class-variance-authority",
            "clsx",
            "tailwind-merge",
            "cmdk",
            "sonner",
            "date-fns",
            "input-otp",
            "react-day-picker",
            "react-resizable-panels",
          ],
        },
      },
    },
  },
});
