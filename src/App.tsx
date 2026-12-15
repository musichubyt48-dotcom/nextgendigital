import { lazy, Suspense, useEffect, useState } from "react";
import { Navbar } from "@/components/studio/Navbar";
import { Footer } from "@/components/studio/Footer";
import { WhatsAppButton } from "@/components/studio/WhatsAppButton";
import { StructuredData } from "@/components/portfolio/StructuredData";
import { SeoHead } from "@/components/seo/SeoHead";
import { PageTransition } from "@/components/motion/PageTransition";
import { HomePage } from "@/pages/HomePage";
import { LogoIntro } from "@/components/studio/LogoIntro";
import { normalizeRoutePath } from "@/lib/seoConfig";

const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const WorkPage = lazy(() => import("@/pages/WorkPage"));
const PricingPage = lazy(() => import("@/pages/PricingPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const StartAProjectPage = lazy(() => import("@/pages/StartAProjectPage"));
const LegalPage = lazy(() => import("@/pages/LegalPage"));
const LocalSeoPage = lazy(() => import("@/pages/LocalSeoPage"));

export default function App() {
  const getInitialPath = () => {
    if (typeof window === "undefined") return "/";
    const path = window.location.pathname;
    const search = window.location.search;
    const hash = window.location.hash;

    // Support both direct path and hash fallback (e.g. /#services or /services)
    if (path && path !== "/") return `${normalizeRoutePath(path)}${search}${hash}`;
    if (hash && hash.startsWith("#/")) return hash.replace("#", "");
    return `/${search}`;
  };

  const [currentPath, setCurrentPath] = useState<string>(getInitialPath());

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const search = window.location.search;
      const hash = window.location.hash;
      if (hash && hash.startsWith("#/")) {
        setCurrentPath(hash.replace("#", ""));
      } else {
        setCurrentPath(`${normalizeRoutePath(path || "/")}${search}${hash}`);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path.startsWith("#")) {
      // Internal section scroll on home page
      if (normalizeRoutePath(currentPath) !== "/") {
        window.history.pushState({}, "", "/");
        setCurrentPath("/");
        setTimeout(() => {
          const el = document.getElementById(path.replace("#", ""));
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        const el = document.getElementById(path.replace("#", ""));
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    window.history.pushState({}, "", path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Render Page by Route
  const renderCurrentPage = () => {
    const cleanPath = normalizeRoutePath(currentPath);

    // Redirect legacy /work/:slug paths cleanly to /work
    if (cleanPath === "/work") {
      return <WorkPage onNavigate={navigate} />;
    }

    // Extract query parameters if any (e.g. ?bundle=Growth, ?service=business-websites)
    let queryBundle = "";
    let queryService = "";
    if (currentPath.includes("?")) {
      const params = new URLSearchParams(currentPath.split("?")[1].split("#")[0]);
      queryBundle = params.get("bundle") || "";
      queryService = params.get("service") || "";
    }
    if (!queryService && currentPath.includes("#")) {
      queryService = currentPath.split("#")[1] || "";
    }

    switch (cleanPath) {
      case "/services":
        return <ServicesPage onNavigate={navigate} initialService={queryService} />;
      case "/pricing":
        return <PricingPage onNavigate={navigate} />;
      case "/about":
        return <AboutPage onNavigate={navigate} />;
      case "/contact":
        return <ContactPage onNavigate={navigate} />;
      case "/start-a-project":
        return <StartAProjectPage initialBundle={queryBundle} onNavigate={navigate} />;
      case "/website-development-siliguri":
        return <LocalSeoPage variant="siliguri" onNavigate={navigate} />;
      case "/ecommerce-website-development-siliguri":
        return <LocalSeoPage variant="ecommerce-siliguri" onNavigate={navigate} />;
      case "/website-development-sikkim":
        return <LocalSeoPage variant="sikkim" onNavigate={navigate} />;
      case "/privacy-policy":
        return <LegalPage type="privacy" onNavigate={navigate} />;
      case "/terms-and-conditions":
        return <LegalPage type="terms" onNavigate={navigate} />;
      case "/cancellation-refund":
        return <LegalPage type="refund" onNavigate={navigate} />;
      case "/":
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  const transitionKey = normalizeRoutePath(currentPath);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0A241D] flex flex-col selection:bg-[#00D285] selection:text-[#041510] font-sans antialiased">
      <LogoIntro />
      <SeoHead currentPath={currentPath} />
      <StructuredData currentPath={currentPath} />
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">
        <PageTransition key={transitionKey} routeKey={transitionKey}>
          <Suspense fallback={<div className="min-h-[60vh] bg-[#FAF9F6]" aria-hidden="true" />}>
            {renderCurrentPage()}
          </Suspense>
        </PageTransition>
      </main>
      <Footer onNavigate={navigate} />
      <WhatsAppButton />
    </div>
  );
}
