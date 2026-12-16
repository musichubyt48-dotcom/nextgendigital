import { useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Globe,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { projectsData, type ProjectItem } from "@/lib/studioCatalog";

export type LocalSeoVariant = "siliguri" | "ecommerce-siliguri" | "sikkim";

interface LocalSeoPageProps {
  variant: LocalSeoVariant;
  onNavigate: (path: string) => void;
}

interface RegionalFaq {
  question: string;
  answer: string;
}

interface RegionalUseCase {
  title: string;
  locations: string;
  description: string;
  deliverables: string[];
}

interface RegionalRecommendedPlan {
  name: string;
  price: string;
  summary: string;
  bundleQuery: string;
  highlights: string[];
}

interface VariantConfig {
  eyebrow: string;
  h1Lead: string;
  h1Accent: string;
  intro: string;
  areaChips: string[];
  sectionHeading: string;
  sectionSubcopy: string;
  useCases: RegionalUseCase[];
  featuredProjectIds: string[];
  recommendedPlans: RegionalRecommendedPlan[];
  faqs: RegionalFaq[];
  ctaTitle: string;
  ctaCopy: string;
  relatedLinks: Array<{ label: string; path: string }>;
}

const VARIANT_CONFIGS: Record<LocalSeoVariant, VariantConfig> = {
  siliguri: {
    eyebrow: "Siliguri · Darjeeling · Kalimpong · North Bengal",
    h1Lead: "Website Development Company in ",
    h1Accent: "Siliguri & North Bengal.",
    intro:
      "ZIVDEV builds fast, responsive websites, clinic booking portals, and Google Business Profile systems for businesses across Siliguri, Sevoke Road, Matigara, Darjeeling, Kalimpong, and North Bengal.",
    areaChips: [
      "Siliguri",
      "Matigara",
      "Darjeeling",
      "Kalimpong",
      "Kurseong",
      "Jalpaiguri",
      "North Bengal",
    ],
    sectionHeading: "Websites Built Around North Bengal Industries",
    sectionSubcopy:
      "Siliguri is the commercial gateway connecting North Bengal, Sikkim, and Northeast India. Your website should make it simple for local buyers, patients, and corporate enquiries to trust you and reach out immediately.",
    useCases: [
      {
        title: "Healthcare, Dental Clinics & Diagnostics",
        locations: "Siliguri, Pradhan Nagar, Sevoke Road & Jalpaiguri",
        description:
          "Clear doctor profiles, treatment breakdowns, clinic timings, Google Maps integration, and direct WhatsApp appointment booking so patients can book without friction.",
        deliverables: [
          "Service & specialist overview pages",
          "One-tap WhatsApp & phone appointment links",
          "Google Business Profile optimization & review QR setup",
        ],
      },
      {
        title: "Real Estate, Construction & Local Contractors",
        locations: "Siliguri, Matigara, Bagdogra & North Bengal",
        description:
          "Corporate websites showcasing completed residential or commercial projects, structural capabilities, gallery walkthroughs, and structured client enquiry forms.",
        deliverables: [
          "Project showcase galleries with category clarity",
          "Mobile-ready site layout for on-the-go property buyers",
          "Lead capture routed directly to email & WhatsApp",
        ],
      },
      {
        title: "Institutes, Fitness Studios & Service Firms",
        locations: "Siliguri, Darjeeling & Kalimpong",
        description:
          "Program schedules, admissions or membership enquiries, instructor profiles, and fast mobile pages designed for high local search clarity.",
        deliverables: [
          "Course, batch, or membership details",
          "Clean SEO structure & semantic headings",
          "1-year domain & SSL hosting setup included",
        ],
      },
    ],
    featuredProjectIds: ["gayatri-dental", "ab-construction", "chetan-dance"],
    recommendedPlans: [
      {
        name: "Starter Website Plan",
        price: "₹4,999",
        summary: "Ideal for clinics, local firms, and growing service businesses in Siliguri.",
        bundleQuery: "Starter Website Plan",
        highlights: [
          "Up to 5 custom responsive pages",
          "WhatsApp & direct call integration",
          "1-year domain & hosting included",
        ],
      },
      {
        name: "Business Website Plan",
        price: "₹10,999",
        summary: "Built for multi-service firms, construction brands, and established companies.",
        bundleQuery: "Business Website Plan",
        highlights: [
          "Multi-page layout with 9–10 pages",
          "Structured service presentation & enquiry forms",
          "1-year domain & hosting included",
        ],
      },
      {
        name: "Business Growth Package",
        price: "₹12,999",
        summary:
          "Combines your full Business Website with Google Business Profile & QR review setup.",
        bundleQuery: "Business Growth Package",
        highlights: [
          "9–10 page Business Website included",
          "Google Business Profile optimization",
          "Digital Google Review QR + physical QR stand",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does website development cost in Siliguri?",
        answer:
          "ZIVDEV's standalone website plans start at ₹2,999 for a Professional Landing Page, ₹4,999 for a Starter Website Plan (up to 5 pages), ₹9,999 for an E-commerce Website, ₹10,999 for a Business Website Plan, and ₹15,999+ for Advanced custom builds. All stated plans include 1 year of domain and hosting.",
      },
      {
        question: "Do you work with businesses outside Siliguri in Darjeeling and Kalimpong?",
        answer:
          "Yes. We work directly with businesses across Siliguri, Matigara, Bagdogra, Darjeeling, Kurseong, Kalimpong, Jalpaiguri, and all of North Bengal through direct calls, WhatsApp, and milestone previews.",
      },
      {
        question: "Can you also set up our Google Business Profile for Siliguri searches?",
        answer:
          "Yes. Both our Online Business Packages (starting at ₹5,999) and standalone Digital Presence services (Google Business Profile Setup at ₹999 or Optimization at ₹1,499) cover structured Google Business Profile setup and customer review QR systems.",
      },
    ],
    ctaTitle: "Looking for a Website Development Partner in Siliguri?",
    ctaCopy:
      "Share your business goals and timeline with ZIVDEV for clear pricing, transparent 50/50 milestones, and direct studio communication.",
    relatedLinks: [
      {
        label: "E-commerce Website Development in Siliguri",
        path: "/ecommerce-website-development-siliguri",
      },
      { label: "Website Development in Sikkim & Gangtok", path: "/website-development-sikkim" },
      { label: "Compare All Website Plans & Packages", path: "/pricing" },
    ],
  },

  "ecommerce-siliguri": {
    eyebrow: "Online Stores · Product Catalogs · North Bengal Retail",
    h1Lead: "E-commerce Website Development in ",
    h1Accent: "Siliguri & North Bengal.",
    intro:
      "Launch a mobile-first online store with clean product categories, crisp photography, WhatsApp order routing, and straightforward catalog management — starting at ₹9,999 with 1-year domain and hosting included.",
    areaChips: [
      "Siliguri Retail",
      "Hong Kong Market & Hill Cart Rd",
      "Darjeeling Tea & Crafts",
      "Kalimpong Nurseries",
      "North Bengal Wholesale",
    ],
    sectionHeading: "Designed for Real Retail & Catalog Businesses",
    sectionSubcopy:
      "Whether you sell apparel, accessories, regional tea, packaged foods, or wholesale goods from Siliguri and the hills, shoppers browse primarily on mobile and want fast product discovery without clunky marketplace clutter.",
    useCases: [
      {
        title: "Boutiques, Fashion, Jewellery & Lifestyle Stores",
        locations: "Siliguri, Darjeeling & North Bengal",
        description:
          "Visual storefront layouts built to highlight product variants, collections, pricing, and clear WhatsApp or cart-style purchase flows.",
        deliverables: [
          "Category filtering & mobile-friendly product cards",
          "Fast WebP image optimization for crisp product galleries",
          "Direct WhatsApp order summary or checkout guidance",
        ],
      },
      {
        title: "Darjeeling Tea, Organic Food & Specialty Goods",
        locations: "Darjeeling, Kurseong, Kalimpong & Siliguri",
        description:
          "Tell the story behind your harvest or craft while giving buyers across India an easy way to browse pack sizes and place direct orders without third-party commissions.",
        deliverables: [
          "Clear pack size, origin & product specification layout",
          "SEO-friendly product & category structure",
          "Social media & Google Maps storefront links",
        ],
      },
      {
        title: "Multi-Category Distributors & Local Wholesalers",
        locations: "Siliguri, Matigara & Northeast Supply Routes",
        description:
          "Replace heavy PDF price lists with an organized digital catalog that retail partners and regional buyers can search and enquire from in seconds.",
        deliverables: [
          "Structured catalog sections & specification details",
          "Quick bulk-enquiry / WhatsApp order requests",
          "Optional admin panel in Advanced Website builds",
        ],
      },
    ],
    featuredProjectIds: ["queen-gallery", "infinity-store"],
    recommendedPlans: [
      {
        name: "E-commerce Website",
        price: "₹9,999",
        summary:
          "Dedicated online store built to showcase products and enable smooth online shopping.",
        bundleQuery: "E-commerce Website",
        highlights: [
          "Product catalog & clean category browsing",
          "Mobile-first shopping & WhatsApp/enquiry flow",
          "1-year domain & hosting included",
        ],
      },
      {
        name: "Advanced Website Plan",
        price: "₹15,999+",
        summary:
          "For stores needing an admin panel, custom inventory workflows, or bespoke features.",
        bundleQuery: "Advanced Website Plan",
        highlights: [
          "Custom storefront design + admin panel",
          "Custom business integrations & modules",
          "1-year domain & hosting included",
        ],
      },
      {
        name: "Advanced Growth Package",
        price: "₹19,999",
        summary:
          "Full custom storefront, Google Business Profile optimization, and digital review tools.",
        bundleQuery: "Advanced Growth Package",
        highlights: [
          "Custom website / store + tailored functionality",
          "Google Business Profile setup & optimization",
          "Review QR tools & physical stand",
        ],
      },
    ],
    faqs: [
      {
        question: "What is included in ZIVDEV's ₹9,999 E-commerce Website plan?",
        answer:
          "Our E-commerce Website plan at ₹9,999 covers a responsive online store structured around your product categories, product detail pages, clear customer ordering or WhatsApp enquiry flows, SSL security, and 1 year of domain and hosting.",
      },
      {
        question: "Can I manage products myself through an admin panel?",
        answer:
          "Yes. If you want self-managed product editing, order tracking, or custom backend workflows, our Advanced Website Plan (₹15,999+) and Custom Business Systems include an admin panel tailored to your store.",
      },
      {
        question: "Do you build e-commerce sites for Siliguri shops selling across India?",
        answer:
          "Yes. While we actively serve retail and wholesale businesses in Siliguri, Darjeeling, Kalimpong, and North Bengal, every storefront is engineered for fast national mobile browsing across India.",
      },
    ],
    ctaTitle: "Ready to Take Your Siliguri Store Online?",
    ctaCopy:
      "Tell us how many products you have and how you prefer to accept orders or enquiries, and we will scope the clearest build for your store.",
    relatedLinks: [
      {
        label: "Website Development Company in Siliguri",
        path: "/website-development-siliguri",
      },
      { label: "Website Development in Sikkim & Gangtok", path: "/website-development-sikkim" },
      { label: "View Full E-commerce Work & Case Studies", path: "/work" },
    ],
  },

  sikkim: {
    eyebrow: "Gangtok · Namchi · Jorethang · Pelling · Sikkim",
    h1Lead: "Website Development in ",
    h1Accent: "Sikkim & Website Designer in Gangtok.",
    intro:
      "ZIVDEV designs fast, lightweight websites, direct room-booking enquiry flows, and Google Business Profile presence for resorts, homestays, tour operators, and businesses across Gangtok, Namchi, Jorethang, and Sikkim.",
    areaChips: ["Gangtok", "Namchi", "Jorethang", "Pelling", "Ravangla", "Tadong", "Sikkim"],
    sectionHeading: "Built for Sikkim Hospitality, Tours & Local Businesses",
    sectionSubcopy:
      "Travelers searching for stays and tour operators in Gangtok, Namchi, and Jorethang often browse on hill mobile networks while comparing properties. Clean photography, fast loading speeds, and direct WhatsApp booking enquiries help guests reach your property directly.",
    useCases: [
      {
        title: "Hotels, Boutique Resorts & Homestays",
        locations: "Gangtok, Pelling, Namchi & East/South Sikkim",
        description:
          "Showcase rooms, scenic amenities, tariff ranges, and nearby sightseeing while letting travelers send direct stay enquiries via WhatsApp or form without heavy third-party portal friction.",
        deliverables: [
          "Room galleries, tariff highlights & check-in/out inquiry form",
          "Lightweight WebP media for fast loading on mountain mobile data",
          "Google Maps & Google Business Profile alignment",
        ],
      },
      {
        title: "Sikkim Tour Operators, Cab Services & Travel Agencies",
        locations: "Gangtok, Siliguri–Gangtok Corridor & Jorethang",
        description:
          "Present multi-day North Sikkim, Nathula, Namchi, and Darjeeling itineraries cleanly with instant WhatsApp itinerary requests.",
        deliverables: [
          "Day-by-day tour package & vehicle details",
          "Custom trip enquiry forms capturing dates & group size",
          "Clear SEO page titles & structured headings",
        ],
      },
      {
        title: "Clinics, Cafes, Schools & Local Services in Sikkim",
        locations: "Gangtok, Tadong, Namchi & Jorethang",
        description:
          "Give local businesses in Sikkim a credible, modern website paired with a structured Google Business Profile and review QR stand so local residents and visitors find accurate hours and directions.",
        deliverables: [
          "Mobile-first responsive design across all screens",
          "WhatsApp click-to-chat & accurate Map pins",
          "Digital & physical Google Review QR workflow",
        ],
      },
    ],
    featuredProjectIds: ["sungava-resort", "gayatri-dental", "queen-gallery"],
    recommendedPlans: [
      {
        name: "Starter Website Plan",
        price: "₹4,999",
        summary:
          "Clean 5-page presence for homestays, local businesses, and travel desks in Sikkim.",
        bundleQuery: "Starter Website Plan",
        highlights: [
          "Up to 5 fast, mobile-friendly pages",
          "Direct WhatsApp enquiry & Map links",
          "1-year domain & hosting included",
        ],
      },
      {
        name: "Business Growth Package",
        price: "₹12,999",
        summary: "9–10 page resort/business site + Google Business Profile & review QR stand.",
        bundleQuery: "Business Growth Package",
        highlights: [
          "Multi-page Business Website (9–10 pages)",
          "Google Business Profile optimization",
          "Digital & physical Google Review QR setup",
        ],
      },
      {
        name: "Advanced Website Plan",
        price: "₹15,999+",
        summary: "Custom booking workflows, itinerary systems, and admin panel management.",
        bundleQuery: "Advanced Website Plan",
        highlights: [
          "Custom room or tour booking flows",
          "Admin panel & tailored integrations",
          "1-year domain & hosting included",
        ],
      },
    ],
    faqs: [
      {
        question:
          "Do you work with hotels, homestays, and businesses in Gangtok, Namchi, and Jorethang?",
        answer:
          "Yes. We work directly with hospitality properties, travel agencies, clinics, and local businesses across Gangtok, Namchi, Jorethang, Pelling, and Sikkim—including building Sungava Resort & Spa's interactive hospitality website.",
      },
      {
        question:
          "Can a hotel or tour website handle direct WhatsApp enquiries instead of paying OTA commissions?",
        answer:
          "Yes. Our websites include structured room/package pages and direct WhatsApp + form enquiry flows so guests can check availability and talk to your front desk directly with zero per-booking commission.",
      },
      {
        question: "Are your websites fast on mobile connections in Sikkim?",
        answer:
          "Yes. We compress visuals to lightweight WebP, split non-essential JavaScript, avoid bloated page builders, and test layouts across mobile screens so guests can browse rooms and packages smoothly.",
      },
    ],
    ctaTitle: "Need a Website Designer in Gangtok, Namchi, or Jorethang?",
    ctaCopy:
      "Discuss your property, travel service, or business with ZIVDEV for a lightweight, modern website and Google Business Profile setup.",
    relatedLinks: [
      {
        label: "Website Development Company in Siliguri",
        path: "/website-development-siliguri",
      },
      {
        label: "E-commerce Website Development in Siliguri",
        path: "/ecommerce-website-development-siliguri",
      },
      { label: "View Live Client Websites", path: "/work" },
    ],
  },
};

export function LocalSeoPage({ variant, onNavigate }: LocalSeoPageProps) {
  const config = VARIANT_CONFIGS[variant];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredProjects: ProjectItem[] = config.featuredProjectIds
    .map((id) => projectsData.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));

  return (
    <div className="w-full overflow-x-clip flex flex-col bg-[#FAF9F6] text-[#041510]">
      {/* 1. Hero Section matching ZIVDEV Dark Emerald Style */}
      <section className="pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 bg-[#041510] text-white border-b border-[#00D285]/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center gap-2.5">
            <span className="h-px w-6 bg-[#00D285]" />
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#00D285] font-semibold">
              {config.eyebrow}
            </span>
            <span className="h-px w-6 bg-[#00D285]" />
          </div>

          <h1 className="mt-4 sm:mt-5 text-3xl sm:text-5xl md:text-6xl font-display font-extrabold uppercase tracking-tight leading-[1.06] text-white text-balance">
            {config.h1Lead}
            <span className="text-[#00D285]">{config.h1Accent}</span>
          </h1>

          <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg font-sans text-[#A4CBB7] leading-relaxed max-w-3xl mx-auto">
            {config.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {config.areaChips.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#06211A] text-[#E8F7EE] border border-[#00D285]/25"
              >
                <MapPin size={11} className="text-[#00D285]" />
                <span>{area}</span>
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="/start-a-project"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/start-a-project");
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#00D285] text-[#041510] hover:bg-[#00e599] font-mono text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-colors"
            >
              <span>Start a Project</span>
              <ArrowRight size={15} />
            </a>
            <a
              href="https://wa.me/918509332038?text=Hello%20ZIVDEV,%20I%20would%20like%20to%20discuss%20a%20website%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#06211A] border border-[#00D285]/35 text-white hover:border-[#00D285] font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
            >
              <MessageCircle size={15} className="text-[#00D285]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Industry & Regional Capabilities */}
      <section className="py-14 sm:py-20 bg-[#FAF9F6] border-b border-[#00D285]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#0E744D] font-bold">
              <Sparkles size={13} />
              <span>Regional Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-tight text-[#041510]">
              {config.sectionHeading}
            </h2>
            <p className="text-sm sm:text-base font-sans text-[#0A241D]/80 leading-relaxed">
              {config.sectionSubcopy}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.useCases.map((item) => {
              const IconComp =
                variant === "ecommerce-siliguri"
                  ? ShoppingBag
                  : variant === "sikkim"
                    ? Globe
                    : Building2;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl bg-white border border-[#00D285]/20 p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#0E744D]">
                        {item.locations}
                      </span>
                      <div className="h-9 w-9 rounded-lg bg-[#00D285]/12 border border-[#00D285]/25 text-[#0E744D] flex items-center justify-center shrink-0">
                        <IconComp size={17} />
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-xl text-[#041510] leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-sans text-[#0A241D]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-[#00D285]/12">
                    {item.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 text-xs font-sans text-[#041510]/85"
                      >
                        <CheckCircle2 size={14} className="text-[#0E744D] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Recommended Plans */}
      <section className="py-14 sm:py-20 bg-[#F4FAF6] border-b border-[#00D285]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0E744D] font-bold">
                Transparent Plans
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-tight text-[#041510]">
                Recommended Plans &amp; Packages
              </h2>
              <p className="text-xs sm:text-sm font-sans text-[#0A241D]/75">
                Every stated website plan and business package includes 1 year of domain and
                hosting, SSL setup, and 50% advance / 50% before handover milestones.
              </p>
            </div>
            <a
              href="/pricing"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/pricing");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#0E744D] hover:text-[#041510]"
            >
              <span>Compare All Plans</span>
              <ArrowRight size={14} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.recommendedPlans.map((plan, idx) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 border ${
                  idx === 1
                    ? "bg-[#06211A] text-white border-[#00D285]/45 shadow-md"
                    : "bg-white text-[#041510] border-[#00D285]/20 shadow-xs"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3
                      className={`font-display font-bold text-xl ${
                        idx === 1 ? "text-white" : "text-[#041510]"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <span className="font-mono text-lg font-extrabold text-[#00D285] shrink-0">
                      {plan.price}
                    </span>
                  </div>
                  <p
                    className={`text-xs sm:text-sm font-sans leading-relaxed ${
                      idx === 1 ? "text-[#A4CBB7]" : "text-[#0A241D]/75"
                    }`}
                  >
                    {plan.summary}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {plan.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2 text-xs font-sans">
                        <CheckCircle2
                          size={14}
                          className={`${idx === 1 ? "text-[#00D285]" : "text-[#0E744D]"} shrink-0 mt-0.5`}
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`/start-a-project?bundle=${encodeURIComponent(plan.bundleQuery)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/start-a-project?bundle=${encodeURIComponent(plan.bundleQuery)}`);
                  }}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                    idx === 1
                      ? "bg-[#00D285] text-[#041510] hover:bg-[#00e599]"
                      : "bg-[#041510] text-white hover:bg-[#0B5D3E]"
                  }`}
                >
                  <span>Select {plan.name}</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Relevant Live Client Work */}
      <section className="py-14 sm:py-20 bg-[#FAF9F6] border-b border-[#00D285]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0E744D] font-bold">
                Live Portfolio
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-tight text-[#041510]">
                Relevant Websites Built by ZIVDEV
              </h2>
            </div>
            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/work");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#0E744D] hover:text-[#041510]"
            >
              <span>Explore All Work</span>
              <ArrowRight size={14} />
            </a>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              featuredProjects.length === 2 ? "md:grid-cols-2 max-w-5xl mx-auto" : "md:grid-cols-3"
            }`}
          >
            {featuredProjects.map((proj) => (
              <article
                key={proj.id}
                className="rounded-2xl overflow-hidden bg-white border border-[#00D285]/20 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#041510] overflow-hidden">
                    <img
                      src={proj.image}
                      alt={`${proj.title} — ${proj.category} website designed and developed by ZIVDEV`}
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-5 sm:p-6 space-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#0E744D]">
                      {proj.category}
                    </span>
                    <h3 className="font-display font-bold text-xl text-[#041510]">{proj.title}</h3>
                    <p className="text-xs sm:text-sm font-sans text-[#0A241D]/80 leading-relaxed">
                      {proj.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 pt-2">
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#041510] hover:text-[#0E744D]"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Regional FAQ + Cross-Links */}
      <section className="py-14 sm:py-20 bg-[#FAF9F6] border-b border-[#00D285]/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0E744D] font-bold">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-tight text-[#041510]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl bg-white border border-[#00D285]/20 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-base sm:text-lg text-[#041510] cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={`text-[#0E744D] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm font-sans text-[#0A241D]/80 leading-relaxed border-t border-[#00D285]/10 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Internal Links across Regional & Core Pages */}
          <div className="rounded-2xl bg-[#F4FAF6] border border-[#00D285]/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#0E744D] block">
                Explore Related Pages
              </span>
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                {config.relatedLinks.map((link) => (
                  <a
                    key={link.path}
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#041510] hover:text-[#0E744D] underline underline-offset-4"
                  >
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contact");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#0E744D] hover:text-[#041510] shrink-0"
            >
              <span>Contact Studio</span>
              <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* 6. Dark Bottom CTA */}
      <section className="py-16 sm:py-24 bg-[#041510] text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold uppercase tracking-tight text-white">
            {config.ctaTitle}
          </h2>
          <p className="text-sm sm:text-base font-sans text-[#A4CBB7] leading-relaxed">
            {config.ctaCopy}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="/start-a-project"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/start-a-project");
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#00D285] text-[#041510] hover:bg-[#00e599] font-mono text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-colors"
            >
              <span>Start a Project</span>
              <ArrowRight size={15} />
            </a>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services");
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#06211A] border border-[#00D285]/35 text-white hover:border-[#00D285] font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
            >
              <span>View All Services</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LocalSeoPage;
