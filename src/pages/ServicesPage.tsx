import { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Cpu,
  TrendingUp,
  ShieldCheck,
  MessageCircle,
  Layers,
  Clock,
  SlidersHorizontal,
  Target,
  ShoppingBag,
  MapPin,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { FinalCtaSection } from "@/components/studio/FinalCtaSection";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { coreServiceCategories, coreServicesList } from "@/lib/studioCatalog";
import logo from "@/assets/opt/zivdev_main_logo.webp";

interface ServicesPageProps {
  onNavigate: (path: string) => void;
  initialService?: string;
}

interface ServiceCategoryDetail {
  id: string;
  num: string;
  title: string;
  tagline: string;
  overview: string;
  whoItsFor: string;
  items: string[];
  note: string;
  ctaText: string;
  bundle: string;
  icon: typeof Globe;
}

const categoryDetails: ServiceCategoryDetail[] = [
  {
    id: coreServiceCategories[0].id,
    num: coreServiceCategories[0].num,
    title: coreServiceCategories[0].title,
    tagline: "Landing Pages, Business Websites, E-commerce & Premium Websites",
    overview:
      "We build fast, responsive, custom-structured websites across every business stage — from focused single-page landing sites to multi-page business portals and online storefronts.",
    whoItsFor:
      "Growing businesses, clinics, resorts, retail stores, service providers, and modern brands.",
    items: coreServiceCategories[0].items,
    note: "Packages include 1 year of domain and hosting (renewal charged separately after 1 year).",
    ctaText: "View Website Packages",
    bundle: "Online Presence Package",
    icon: Globe,
  },
  {
    id: coreServiceCategories[1].id,
    num: coreServiceCategories[1].num,
    title: coreServiceCategories[1].title,
    tagline: "Custom Software, Booking Systems, CRM & Workflow Automation",
    overview:
      "We develop practical business systems and workflow automation to organize customer enquiries, online bookings, internal operations, and custom admin dashboards.",
    whoItsFor:
      "Hotels, travel agencies, salons, service teams, and growing operations outgrowing manual spreadsheets.",
    items: coreServiceCategories[1].items,
    note: "Advanced features, integrations, and dashboards are subject to feasibility and separate custom quotation.",
    ctaText: "Request Custom Scope",
    bundle: "Custom",
    icon: Cpu,
  },
  {
    id: coreServiceCategories[2].id,
    num: coreServiceCategories[2].num,
    title: coreServiceCategories[2].title,
    tagline: "Google Business Profile Optimization, Digital Review QR & Online Growth",
    overview:
      "Strengthen how customers discover and trust your business online through Google Business Profile optimization, digital review QR workflows, and campaign support.",
    whoItsFor:
      "Shops, restaurants, clinics, salons, resorts, and service brands seeking stronger online visibility.",
    items: coreServiceCategories[2].items,
    note: "Advertising budget is always separate from service fees. No guaranteed sales or leads claims.",
    ctaText: "Explore Growth Packages",
    bundle: "Business Growth Package",
    icon: TrendingUp,
  },
];

const serviceIconMap: Record<string, typeof Globe> = {
  "landing-pages": Target,
  "business-websites": Globe,
  "ecommerce-websites": ShoppingBag,
  "premium-websites": Layers,
  "google-business-profile": MapPin,
  "custom-software-systems": Cpu,
};

const itemToSlugMap: Record<string, string> = {
  "Landing Pages": "landing-pages",
  "Business Websites": "business-websites",
  "E-commerce Websites": "ecommerce-websites",
  "Premium Websites": "premium-websites",
  "Google Business Profile Creation & Optimization": "google-business-profile",
  "Custom Software & Systems": "custom-software-systems",
};

const workingPrinciples = [
  {
    icon: ShieldCheck,
    title: "Clear Scope & Milestones",
    desc: "Projects begin with 50% advance against an agreed written scope, with the remaining 50% settled before deployment and handover.",
  },
  {
    icon: Clock,
    title: "1-Year Domain & Hosting",
    desc: "Website packages include one year of domain and hosting, with clear renewal terms afterward.",
  },
  {
    icon: SlidersHorizontal,
    title: "Optional Maintenance",
    desc: "Maintenance is never forced into initial website packages; optional monthly plans are available separately starting at ₹499/month.",
  },
  {
    icon: Layers,
    title: "Practical Custom Systems",
    desc: "We build booking flows, CRM tracking, and admin panels tailored to real business operations based on scope and feasibility.",
  },
];

export function ServicesPage({ onNavigate, initialService }: ServicesPageProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!initialService) {
      setActiveFilter("all");
      return;
    }

    if (categoryDetails.some((c) => c.id === initialService)) {
      setActiveFilter(initialService);
      return;
    }

    const matchedService = coreServicesList.find((s) => s.slug === initialService);
    if (matchedService) {
      setActiveFilter(matchedService.categoryId);
      setTimeout(() => {
        const el = document.getElementById(matchedService.slug);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 200);
    }
  }, [initialService]);

  const scrollToCoreService = (slug: string) => {
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const filteredServices =
    activeFilter === "all" ? categoryDetails : categoryDetails.filter((s) => s.id === activeFilter);

  const filteredCoreServices =
    activeFilter === "all"
      ? coreServicesList
      : coreServicesList.filter((s) => s.categoryId === activeFilter);

  return (
    <div className="w-full overflow-x-clip flex flex-col bg-[#FAF9F6]">
      {/* 1. Reference-Inspired Dark Emerald Services Hero with Deep-Depth Circular Logo & Orbiting Tech Stack */}
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 md:pt-36 md:pb-20 bg-[#041510] text-white border-b border-[#00D285]/15 relative overflow-hidden">
        {/* Clean Radial Emerald Atmospheric Depth Glow (Mobile GPU Safe) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 75% 48%, rgba(0, 210, 133, 0.2) 0%, rgba(6, 33, 26, 0.5) 38%, rgba(4, 21, 16, 0.98) 76%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            {/* Left Copy & Action Controls */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }}
                className="inline-flex items-center gap-3"
              >
                <span className="h-px w-6 bg-[#00D285]" />
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#00D285] font-bold">
                  ZivDev · Services &amp; Capabilities
                </span>
              </motion.div>

              <h1 className="text-[1.45rem] sm:text-3xl lg:text-[2.6rem] xl:text-[2.85rem] font-display font-extrabold uppercase text-white tracking-tight leading-[1.12]">
                <motion.span
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] as const }}
                  className="block text-white"
                >
                  Website Development,
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] as const }}
                  className="block text-[#00D285]"
                >
                  Systems &amp; Growth.
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] as const }}
                className="text-sm sm:text-base font-sans text-[#E8F7EE]/90 leading-relaxed max-w-xl font-normal"
              >
                Explore our complete range of Website Development services — Landing Pages, Business
                Websites, E-commerce, and Premium Websites — alongside Business Systems &amp;
                Automation and Google Business Profile optimization.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="pt-1 flex flex-wrap items-center gap-3"
              >
                <MagneticButton
                  variant="primary"
                  href="/start-a-project"
                  onClick={(e) => {
                    e?.preventDefault();
                    onNavigate("/start-a-project");
                  }}
                  className="!rounded-full !py-3 !px-6 sm:!py-3.5 sm:!px-7 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider whitespace-nowrap shrink-0"
                >
                  <span>START A PROJECT</span>
                  <ArrowRight size={15} />
                </MagneticButton>

                <a
                  href="/pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/pricing");
                  }}
                  className="inline-flex items-center gap-2 py-3 px-5 sm:py-3.5 sm:px-6 rounded-full font-mono text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#06211A] hover:bg-[#092C22] text-white border border-[#00D285]/35 hover:border-[#00D285]/75 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>View Packages</span>
                  <ArrowUpRight size={14} className="text-[#00D285]" />
                </a>
              </motion.div>

              <div className="pt-3 max-w-md">
                <div className="h-px w-full bg-gradient-to-r from-[#00D285]/35 via-[#00D285]/15 to-transparent" />
              </div>
            </div>

            {/* Right Deep-Depth Circular Logo + 2 Concentric Rings (4 Inner Elements Attached Directly to the Inner Circle Around the Logo) */}
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] as const }}
              className="lg:col-span-6 flex items-center justify-center py-2 sm:py-4"
            >
              <div className="relative w-[256px] h-[256px] sm:w-[340px] sm:h-[340px] lg:w-[410px] lg:h-[410px] max-w-full flex items-center justify-center">
                {/* Subtle Central Ambient Ring Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[22%] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(0,210,133,0.18) 0%, rgba(0,210,133,0.03) 65%, transparent 100%)",
                  }}
                />

                {/* Outer Orbital Track Ring & 4 Attached Outer Tech Icons (HTML5, Figma, JS, CSS3) */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-[8%] rounded-full border border-[#00D285]/22 pointer-events-none ${
                    shouldReduceMotion ? "" : "animate-orbit-outer"
                  }`}
                >
                  {/* Top: HTML5 */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div
                      className={`h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 rounded-xl sm:rounded-2xl bg-[#06211A] border border-[#00D285]/40 shadow-[0_8px_22px_rgba(0,0,0,0.55)] flex items-center justify-center ${
                        shouldReduceMotion ? "" : "animate-orbit-outer-counter"
                      }`}
                      title="HTML5"
                    >
                      <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6" fill="none">
                        <path d="M5 3L7 25.5L16 28.5L25 25.5L27 3H5Z" fill="#E34F26" />
                        <path d="M16 5V26.4L23.3 24.1L25 5H16Z" fill="#EF652A" />
                        <path
                          d="M16 12.2H11.6L11.3 8.8H16V5.5H8L8.9 15.5H16V12.2ZM16 20.6L12.3 19.6L12.1 17H8.8L9.2 22.1L16 24V20.6Z"
                          fill="#EBEBEB"
                        />
                        <path
                          d="M16 12.2V15.5H19.9L19.5 19.6L16 20.6V24L22.8 22.1L23.7 12.2H16ZM16 5.5V8.8H23.7L24 5.5H16Z"
                          fill="#FFFFFF"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Right: Figma */}
                  <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2">
                    <div
                      className={`h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 rounded-xl sm:rounded-2xl bg-[#06211A] border border-[#00D285]/40 shadow-[0_8px_22px_rgba(0,0,0,0.55)] flex items-center justify-center ${
                        shouldReduceMotion ? "" : "animate-orbit-outer-counter"
                      }`}
                      title="Figma"
                    >
                      <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6" fill="none">
                        <path
                          d="M12.5 28C14.7091 28 16.5 26.2091 16.5 24V20H12.5C10.2909 20 8.5 21.7909 8.5 24C8.5 26.2091 10.2909 28 12.5 28Z"
                          fill="#0ACF83"
                        />
                        <path
                          d="M8.5 16C8.5 13.7909 10.2909 12 12.5 12H16.5V20H12.5C10.2909 20 8.5 18.2091 8.5 16Z"
                          fill="#A259FF"
                        />
                        <path
                          d="M8.5 8C8.5 5.79086 10.2909 4 12.5 4H16.5V12H12.5C10.2909 12 8.5 10.2091 8.5 8Z"
                          fill="#F24E1E"
                        />
                        <path
                          d="M16.5 4H20.5C22.7091 4 24.5 5.79086 24.5 8C24.5 10.2091 22.7091 12 20.5 12H16.5V4Z"
                          fill="#FF7262"
                        />
                        <path
                          d="M24.5 16C24.5 18.2091 22.7091 20 20.5 20C18.2909 20 16.5 18.2091 16.5 16C16.5 13.7909 18.2909 12 20.5 12C22.7091 12 24.5 13.7909 24.5 16Z"
                          fill="#1ABCFE"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Bottom: JavaScript */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                    <div
                      className={`h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 rounded-xl sm:rounded-2xl bg-[#06211A] border border-[#00D285]/40 shadow-[0_8px_22px_rgba(0,0,0,0.55)] flex items-center justify-center ${
                        shouldReduceMotion ? "" : "animate-orbit-outer-counter"
                      }`}
                      title="JavaScript"
                    >
                      <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6" fill="none">
                        <rect x="4" y="4" width="24" height="24" rx="4" fill="#F7DF1E" />
                        <path
                          d="M17.7 23.1C18.2 23.9 18.9 24.4 20.1 24.4C21.1 24.4 21.7 23.9 21.7 23.2C21.7 22.4 21 22.1 19.9 21.6L19.3 21.3C17.6 20.6 16.5 19.7 16.5 17.8C16.5 16.1 17.8 14.8 19.8 14.8C21.2 14.8 22.2 15.3 23 16.6L21.3 17.7C20.9 17 20.5 16.7 19.8 16.7C19.1 16.7 18.7 17.1 18.7 17.7C18.7 18.4 19.1 18.7 20.2 19.2L20.8 19.5C22.8 20.3 24 21.2 24 23.2C24 25.3 22.3 26.4 20.1 26.4C17.9 26.4 16.6 25.4 15.9 24.1L17.7 23.1ZM10.4 23.3C10.8 24 11.2 24.4 11.9 24.4C12.6 24.4 13 24.1 13 23.1V15H15.3V23.2C15.3 25.3 14.1 26.4 12.1 26.4C10.4 26.4 9.3 25.5 8.7 24.3L10.4 23.3Z"
                          fill="#041510"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Left: CSS3 */}
                  <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2">
                    <div
                      className={`h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 rounded-xl sm:rounded-2xl bg-[#06211A] border border-[#00D285]/40 shadow-[0_8px_22px_rgba(0,0,0,0.55)] flex items-center justify-center ${
                        shouldReduceMotion ? "" : "animate-orbit-outer-counter"
                      }`}
                      title="CSS3"
                    >
                      <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6" fill="none">
                        <path d="M5 3L7 25.5L16 28.5L25 25.5L27 3H5Z" fill="#1572B6" />
                        <path d="M16 5V26.4L23.3 24.1L25 5H16Z" fill="#33A9DC" />
                        <path
                          d="M16 12.2H9.6L9.9 15.5H16V12.2ZM16 5.5H9L9.3 8.8H16V5.5ZM16 24V20.6L12.3 19.6L12.1 17H8.8L9.2 22.1L16 24Z"
                          fill="#EBEBEB"
                        />
                        <path
                          d="M22.5 12.2L23.1 5.5H16V8.8H19.8L19.5 12.2H16V15.5H19.2L18.8 19.6L16 20.6V24L21.9 22.1L22.5 12.2Z"
                          fill="#FFFFFF"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Inner Circle Near ZIVDEV Logo — 4 Elements Attached Directly ON This Ring */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-[25%] rounded-full border border-[#00D285]/45 bg-[#06211A]/25 shadow-[inset_0_0_32px_rgba(0,210,133,0.12)] pointer-events-none ${
                    shouldReduceMotion ? "" : "animate-orbit-inner"
                  }`}
                >
                  {/* Top-Left on Inner Circle: React */}
                  <div className="absolute top-[14.64%] left-[14.64%] -translate-x-1/2 -translate-y-1/2">
                    <div
                      className={`h-8 w-8 sm:h-10 sm:w-10 lg:h-11 lg:w-11 rounded-xl bg-[#06211A] border border-[#00D285]/50 shadow-[0_6px_18px_rgba(0,0,0,0.55)] flex items-center justify-center ${
                        shouldReduceMotion ? "" : "animate-orbit-inner-counter"
                      }`}
                      title="React"
                    >
                      <svg viewBox="0 0 32 32" className="w-4 h-4 sm:w-5 sm:h-5" fill="none">
                        <circle cx="16" cy="16" r="2.4" fill="#61DAFB" />
                        <ellipse
                          cx="16"
                          cy="16"
                          rx="11"
                          ry="4.2"
                          stroke="#61DAFB"
                          strokeWidth="1.6"
                        />
                        <ellipse
                          cx="16"
                          cy="16"
                          rx="11"
                          ry="4.2"
                          transform="rotate(60 16 16)"
                          stroke="#61DAFB"
                          strokeWidth="1.6"
                        />
                        <ellipse
                          cx="16"
                          cy="16"
                          rx="11"
                          ry="4.2"
                          transform="rotate(120 16 16)"
                          stroke="#61DAFB"
                          strokeWidth="1.6"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Top-Right on Inner Circle: Database */}
                  <div className="absolute top-[14.64%] right-[14.64%] translate-x-1/2 -translate-y-1/2">
                    <div
                      className={`h-8 w-8 sm:h-10 sm:w-10 lg:h-11 lg:w-11 rounded-xl bg-[#06211A] border border-[#00D285]/50 shadow-[0_6px_18px_rgba(0,0,0,0.55)] flex items-center justify-center ${
                        shouldReduceMotion ? "" : "animate-orbit-inner-counter"
                      }`}
                      title="Database & Backend Systems"
                    >
                      <svg viewBox="0 0 32 32" className="w-4 h-4 sm:w-5 sm:h-5" fill="none">
                        <ellipse
                          cx="16"
                          cy="8"
                          rx="9"
                          ry="3.6"
                          fill="#00D285"
                          fillOpacity="0.25"
                          stroke="#00D285"
                          strokeWidth="1.8"
                        />
                        <path
                          d="M7 8V16C7 18 11 19.6 16 19.6C21 19.6 25 18 25 16V8"
                          stroke="#00D285"
                          strokeWidth="1.8"
                        />
                        <path
                          d="M7 16V24C7 26 11 27.6 16 27.6C21 27.6 25 26 25 24V16"
                          stroke="#00D285"
                          strokeWidth="1.8"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Bottom-Right on Inner Circle: Tailwind CSS */}
                  <div className="absolute bottom-[14.64%] right-[14.64%] translate-x-1/2 translate-y-1/2">
                    <div
                      className={`h-8 w-8 sm:h-10 sm:w-10 lg:h-11 lg:w-11 rounded-xl bg-[#06211A] border border-[#00D285]/50 shadow-[0_6px_18px_rgba(0,0,0,0.55)] flex items-center justify-center ${
                        shouldReduceMotion ? "" : "animate-orbit-inner-counter"
                      }`}
                      title="Tailwind CSS"
                    >
                      <svg viewBox="0 0 32 32" className="w-4 h-4 sm:w-5 sm:h-5" fill="none">
                        <path
                          d="M16 8C11.7 8 9 10.1 8 14.4C9.6 12.3 11.4 11.5 13.5 12C14.7 12.3 15.6 13.2 16.5 14.1C18.1 15.7 19.9 17.5 23.9 17.5C28.2 17.5 30.9 15.4 31.9 11.1C30.3 13.2 28.5 14 26.4 13.5C25.2 13.2 24.3 12.3 23.4 11.4C21.8 9.8 20 8 16 8ZM8 17.5C3.7 17.5 1 19.6 0 23.9C1.6 21.8 3.4 21 5.5 21.5C6.7 21.8 7.6 22.7 8.5 23.6C10.1 25.2 11.9 27 15.9 27C20.2 27 22.9 24.9 23.9 20.6C22.3 22.7 20.5 23.5 18.4 23C17.2 22.7 16.3 21.8 15.4 20.9C13.8 19.3 12 17.5 8 17.5Z"
                          fill="#38BDF8"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Bottom-Left on Inner Circle: TypeScript */}
                  <div className="absolute bottom-[14.64%] left-[14.64%] -translate-x-1/2 translate-y-1/2">
                    <div
                      className={`h-8 w-8 sm:h-10 sm:w-10 lg:h-11 lg:w-11 rounded-xl bg-[#06211A] border border-[#00D285]/50 shadow-[0_6px_18px_rgba(0,0,0,0.55)] flex items-center justify-center ${
                        shouldReduceMotion ? "" : "animate-orbit-inner-counter"
                      }`}
                      title="TypeScript"
                    >
                      <svg viewBox="0 0 32 32" className="w-4 h-4 sm:w-5 sm:h-5" fill="none">
                        <rect x="4" y="4" width="24" height="24" rx="4" fill="#3178C6" />
                        <path
                          d="M17.2 15.6H14.1V25H11.7V15.6H8.6V13.6H17.2V15.6ZM24.2 22.3C24.2 24.1 22.8 25.2 20.5 25.2C19 25.2 17.8 24.7 17.1 24L18.2 22.3C18.8 22.9 19.6 23.2 20.5 23.2C21.4 23.2 21.9 22.9 21.9 22.3C21.9 21.7 21.4 21.4 20.2 21L19.5 20.7C17.9 20.1 17.2 19.3 17.2 17.8C17.2 16 18.6 14.9 20.7 14.9C22 14.9 23.1 15.3 23.8 16L22.7 17.6C22.1 17.1 21.4 16.9 20.7 16.9C19.9 16.9 19.4 17.2 19.4 17.7C19.4 18.3 19.9 18.6 21.1 19L21.8 19.3C23.5 19.9 24.2 20.7 24.2 22.3Z"
                          fill="#FFFFFF"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Center Deep-Depth Circular ZIVDEV Logo Medallion */}
                <div className="relative z-20 h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28 rounded-full bg-gradient-to-b from-[#0A3227] to-[#041510] p-1.5 border border-[#00D285]/55 shadow-[0_0_40px_rgba(0,210,133,0.28),0_14px_34px_rgba(0,0,0,0.7)] flex items-center justify-center">
                  <div className="h-full w-full rounded-full bg-[#FAF9F6] border border-[#00D285]/35 flex items-center justify-center p-2 sm:p-2.5 overflow-hidden">
                    <img
                      src={logo}
                      alt="ZIVDEV Studio Logo"
                      width={96}
                      height={96}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Animated Category Filter Bar inside Hero */}
          <div className="mt-10 sm:mt-12 flex overflow-x-auto no-scrollbar flex-nowrap sm:flex-wrap items-center gap-2 pt-6 border-t border-[#00D285]/15 pb-1">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`relative shrink-0 px-4 py-2 rounded-lg font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                activeFilter === "all"
                  ? "text-[#041510]"
                  : "bg-[#06211A] text-[#E8F7EE] border border-[#00D285]/20 hover:border-[#00D285]/50"
              }`}
            >
              {activeFilter === "all" && (
                <motion.span
                  layoutId="servicesPageActiveTab"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#00D285]"
                />
              )}
              <span className="relative z-10">All Services (06)</span>
            </button>

            {categoryDetails.map((s) => {
              const isSelected = activeFilter === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveFilter(s.id)}
                  className={`relative shrink-0 px-4 py-2 rounded-lg font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "text-[#041510]"
                      : "bg-[#06211A] text-[#E8F7EE] border border-[#00D285]/20 hover:border-[#00D285]/50"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="servicesPageActiveTab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#00D285]"
                    />
                  )}
                  <span className="relative z-10">{s.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Visual Core Services Showcase (With Exact Uploaded Images on Top & Animations) */}
      <section className="py-12 sm:py-16 md:py-24 bg-[#041612] text-white border-b border-[#00D285]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-10 border-b border-[#00D285]/15"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#00D285] font-semibold">
                <span className="h-px w-6 bg-[#00D285]" />
                <span>Our Core Services</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold uppercase text-white tracking-tight">
                Core Services &amp; Included Elements.
              </h2>
            </div>

            <motion.a
              href="/pricing"
              whileHover={shouldReduceMotion ? undefined : { x: 3 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/pricing");
              }}
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#00D285] hover:text-white transition-colors self-start md:self-end cursor-pointer shrink-0 group"
            >
              <span>Compare Packages &amp; Rates</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {filteredCoreServices.map((service, idx) => {
              const IconComponent = serviceIconMap[service.slug] || Globe;
              const isHovered = hoveredSlug === service.slug;

              return (
                <motion.div
                  key={`${activeFilter}-${service.slug}`}
                  id={service.slug}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 18,
                  }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: idx * 0.05,
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                  onMouseEnter={() => setHoveredSlug(service.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  className={`group rounded-2xl overflow-hidden border transition-colors duration-200 flex flex-col justify-between ${
                    isHovered
                      ? "bg-[#082B22] border-[#00D285]/60 shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
                      : "bg-[#06211A] border-[#00D285]/20"
                  }`}
                >
                  <div>
                    {/* Top Exact Uploaded Image Container (Uncropped) */}
                    <div
                      className="relative w-full aspect-[16/10] overflow-hidden border-b border-[#00D285]/18 flex items-center justify-center"
                      style={{ backgroundColor: service.imageBg }}
                    >
                      <motion.img
                        src={service.image}
                        alt={`${service.title} — ${service.categoryLabel} service by ZIVDEV`}
                        width={640}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        animate={isHovered && !shouldReduceMotion ? { scale: 1.04 } : { scale: 1 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
                        className="w-full h-full object-contain"
                      />

                      <motion.div
                        initial={false}
                        animate={{ scaleX: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
                        className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#00D285] origin-left"
                      />
                    </div>

                    <div className="p-5 sm:p-6 space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-xs font-bold text-[#00D285] tabular-nums shrink-0">
                            {service.num}
                          </span>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#A4CBB7]/85 border border-[#00D285]/20 bg-[#092C22] px-2 py-0.5 rounded truncate">
                            {service.categoryLabel}
                          </span>
                        </div>
                        <motion.div
                          animate={
                            isHovered && !shouldReduceMotion
                              ? { scale: 1.08, rotate: 4 }
                              : { scale: 1, rotate: 0 }
                          }
                          transition={{ type: "spring", stiffness: 320, damping: 20 }}
                          className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                            isHovered
                              ? "bg-[#00D285] text-[#041510]"
                              : "bg-[#092C22] text-[#00D285] border border-[#00D285]/20"
                          }`}
                        >
                          <IconComponent size={17} strokeWidth={1.85} />
                        </motion.div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight leading-snug group-hover:text-[#00D285] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-sans text-[#A4CBB7] leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      <ul className="space-y-2 pt-3 border-t border-[#00D285]/15">
                        {service.elements.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs font-sans text-[#E8F7EE]/85 leading-snug"
                          >
                            <CheckCircle2 size={14} className="text-[#00D285] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3.5 border-t border-[#00D285]/15 flex items-center justify-between gap-3">
                    <a
                      href={service.ctaPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(service.ctaPath);
                      }}
                      className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#00D285] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowUpRight size={14} />
                    </a>

                    <a
                      href={`https://wa.me/918509332038?text=${encodeURIComponent(
                        `Hello ZIVDEV! I would like to enquire about ${service.title}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire on WhatsApp about ${service.title}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#00D285]/25 text-[11px] font-mono font-medium text-[#E8F7EE] hover:bg-[#00D285] hover:text-[#041510] transition-colors"
                    >
                      <MessageCircle size={13} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Service Pillars & Automation Capabilities */}
      <section className="py-12 sm:py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 sm:pb-10 border-b border-[#00D285]/15"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#0E744D] font-bold">
              <span className="h-px w-6 bg-[#00D285]" />
              <span>Service Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold uppercase text-[#041510] tracking-tight">
              Website Development &amp; Business Systems.
            </h2>
          </div>

          <p className="text-sm sm:text-base font-sans text-[#0A241D] font-medium max-w-md leading-relaxed">
            Structured across three dedicated pillars covering website development, business systems
            &amp; automation, and Google Business Profile growth.
          </p>
        </motion.div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {filteredServices.map((service, idx) => {
            const IconComponent = service.icon;

            return (
              <motion.div
                key={`${activeFilter}-${service.id}`}
                id={service.id}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 18,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                transition={{
                  delay: idx * 0.06,
                  duration: 0.4,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
                className="group rounded-2xl bg-white border border-[#00D285]/22 hover:border-[#00D285]/60 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="bg-[#06211A] text-white p-6 border-b border-[#00D285]/25 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#00D285] bg-[#092C22] border border-[#00D285]/30 px-2.5 py-1 rounded">
                        PILLAR {service.num}
                      </span>
                      <div className="h-9 w-9 rounded-lg bg-[#00D285]/15 text-[#00D285] border border-[#00D285]/30 flex items-center justify-center group-hover:bg-[#00D285] group-hover:text-[#041510] transition-colors">
                        <IconComponent size={18} />
                      </div>
                    </div>

                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-sans text-[#A4CBB7] leading-relaxed">
                      {service.overview}
                    </p>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#041510]">
                        Included Elements
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#0E744D]">
                        {String(service.items.length).padStart(2, "0")} Options
                      </span>
                    </div>

                    <ul className="divide-y divide-[#00D285]/12 border-y border-[#00D285]/12">
                      {service.items.map((item) => {
                        const targetSlug = itemToSlugMap[item];
                        return (
                          <motion.li
                            key={item}
                            whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                            transition={{ duration: 0.15 }}
                          >
                            {targetSlug ? (
                              <a
                                href={`#${targetSlug}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  scrollToCoreService(targetSlug);
                                }}
                                className="py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm font-sans font-medium text-[#0A241D] cursor-pointer hover:text-[#0E744D]"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <CheckCircle2 size={15} className="text-[#0E744D] shrink-0" />
                                  <span className="truncate">{item}</span>
                                </div>
                                <ArrowUpRight size={14} className="text-[#0E744D]/70 shrink-0" />
                              </a>
                            ) : (
                              <div className="py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm font-sans font-medium text-[#0A241D]">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <CheckCircle2 size={15} className="text-[#0E744D] shrink-0" />
                                  <span className="truncate">{item}</span>
                                </div>
                              </div>
                            )}
                          </motion.li>
                        );
                      })}
                    </ul>

                    <div className="text-[11px] font-sans text-[#0A241D]/70 leading-relaxed">
                      <strong className="font-mono uppercase text-[10px] tracking-wider text-[#041510] block mb-0.5">
                        Built For
                      </strong>
                      {service.whoItsFor}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#00D285]/15 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <a
                      href={
                        service.bundle === "Custom" ? "/start-a-project?bundle=Custom" : "/pricing"
                      }
                      onClick={(e) => {
                        e.preventDefault();
                        if (service.bundle === "Custom") {
                          onNavigate("/start-a-project?bundle=Custom");
                        } else {
                          onNavigate("/pricing");
                        }
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider text-[#041510] bg-[#00D285] hover:bg-[#00e599] transition-colors cursor-pointer"
                    >
                      <span>{service.ctaText}</span>
                      <ArrowRight size={13} />
                    </a>

                    <a
                      href={`https://wa.me/918509332038?text=${encodeURIComponent(
                        `Hello ZIVDEV! I would like to enquire about ${service.title}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp enquiry for ${service.title}`}
                      className="p-2.5 rounded-lg border border-[#00D285]/30 text-[#041510] hover:bg-[#06211A] hover:text-[#00D285] transition-colors"
                    >
                      <MessageCircle size={15} />
                    </a>
                  </div>

                  <p className="text-[11px] font-mono text-[#0A241D]/65 leading-relaxed">
                    {service.note}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. Working Principles & Terms */}
      <section className="py-12 sm:py-20 bg-[#F8FAF9] border-t border-[#00D285]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }}
            className="text-center max-w-3xl mx-auto space-y-3 mb-10 sm:mb-14"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-6 bg-[#0E744D]/50" />
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-[#0E744D] font-semibold">
                How ZivDev Works
              </span>
              <span className="h-px w-6 bg-[#0E744D]/50" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold uppercase text-[#041510] tracking-tight">
              Practical Delivery. Clear Terms.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {workingPrinciples.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{
                    delay: idx * 0.06,
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-[#00D285]/15 space-y-2.5 hover:border-[#00D285]/45 transition-colors"
                >
                  <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-[#00D285]/10 text-[#0E744D] flex items-center justify-center">
                    <IconComponent size={17} />
                  </div>
                  <h3 className="font-display font-bold text-sm sm:text-lg text-[#041510]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#0A241D]/75 font-sans leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 pt-8 border-t border-[#00D285]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#0E744D] font-bold block">
                Regional Service Guides
              </span>
              <p className="text-xs sm:text-sm text-[#0A241D]/80 font-sans">
                Serving businesses across Siliguri, North Bengal, Darjeeling, Kalimpong, Gangtok,
                Namchi, Jorethang &amp; Sikkim.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="/website-development-siliguri"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/website-development-siliguri");
                }}
                className="px-3.5 py-2 rounded-lg bg-white border border-[#00D285]/30 hover:border-[#00D285] text-xs font-mono font-bold text-[#041510] hover:text-[#0E744D] transition-colors"
              >
                Siliguri &amp; North Bengal
              </a>
              <a
                href="/ecommerce-website-development-siliguri"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/ecommerce-website-development-siliguri");
                }}
                className="px-3.5 py-2 rounded-lg bg-white border border-[#00D285]/30 hover:border-[#00D285] text-xs font-mono font-bold text-[#041510] hover:text-[#0E744D] transition-colors"
              >
                E-commerce in Siliguri
              </a>
              <a
                href="/website-development-sikkim"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/website-development-sikkim");
                }}
                className="px-3.5 py-2 rounded-lg bg-white border border-[#00D285]/30 hover:border-[#00D285] text-xs font-mono font-bold text-[#041510] hover:text-[#0E744D] transition-colors"
              >
                Sikkim &amp; Gangtok
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <FinalCtaSection
        onStartProject={() => onNavigate("/start-a-project")}
        onExploreWork={() => onNavigate("/work")}
      />
    </div>
  );
}

export default ServicesPage;
