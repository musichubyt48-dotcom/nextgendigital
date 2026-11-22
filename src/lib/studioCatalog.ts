import infinityStoreImg from "@/assets/images/regenerated_image_1795359940082.png";
import fitnessGymImg from "@/assets/images/regenerated_image_1795359942627.png";
import constructionImg from "@/assets/project-construction.webp";

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  idealFor: string;
  features: string[];
  ctaText: string;
  isMainLaunch?: boolean;
  badge?: string;
}

export interface ComparisonRow {
  feature: string;
  landingPage: boolean | string;
  starter: boolean | string;
  onlinePresence: boolean | string;
  businessGrowth: boolean | string;
  advancedGrowth: boolean | string;
}

export interface IndividualServiceItem {
  id: string;
  name: string;
  category: string;
  price: string;
  note?: string;
}

export interface MonthlyMaintenancePlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
}

export interface CoreServiceCategory {
  id: string;
  num: string;
  title: string;
  items: string[];
}

export interface CoreServiceItem {
  slug: string;
  num: string;
  categoryId: string;
  categoryLabel: string;
  title: string;
  description: string;
  elements: string[];
  image: string;
  imageBg: string;
  ctaLabel: string;
  ctaPath: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  liveUrl: string;
  image: string;
}

export interface ProcessStep {
  number: string;
  phase: string;
  name: string;
  tagline: string;
  duration: string;
  description: string;
  deliverables: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Pricing & Scope" | "Technical & Hosting" | "Process & Delivery" | "Capabilities";
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "landing-page",
    name: "Professional Landing Page",
    price: "₹2,999",
    priceNote: "Single Page · 1-Yr Domain & Hosting",
    idealFor: "High-clarity single-page website built for offers, campaigns, or launches.",
    badge: "1 Focused Page",
    features: [
      "High-converting single-page responsive layout",
      "Clear offer framing & service highlights",
      "Direct WhatsApp & enquiry contact form",
      "Fast mobile load & clean SEO structure",
      "1 year domain & hosting included",
    ],
    ctaText: "Select Landing Page",
  },
  {
    id: "starter-website",
    name: "Starter Website Plan",
    price: "₹4,999",
    priceNote: "Includes 1-Yr Domain & Hosting",
    idealFor: "Ideal for small businesses needing a clean, dependable website quickly.",
    badge: "Up to 5 Pages",
    features: [
      "Up to 5 standard responsive pages",
      "Clean, mobile-friendly business layout",
      "Direct WhatsApp & enquiry contact form",
      "Google Maps embed & social links",
      "1 year domain & hosting included",
    ],
    ctaText: "Select Starter Plan",
  },
  {
    id: "online-presence",
    name: "Online Presence Package",
    price: "₹5,999",
    priceNote: "Main Launch Package · 1-Yr Domain & Hosting",
    idealFor:
      "Our recommended launch bundle combining a Starter Website with Google Business Profile.",
    isMainLaunch: true,
    badge: "Main Launch Package",
    features: [
      "Complete Starter Website (up to 5 pages)",
      "Google Business Profile setup & optimization",
      "Custom Google Review link setup",
      "Branded Google Review QR print file",
      "WhatsApp enquiry & 1-Yr Domain + Hosting",
    ],
    ctaText: "Choose Launch Package",
  },
  {
    id: "business-growth",
    name: "Business Growth Plan",
    price: "₹7,999",
    priceNote: "8–10 Pages · 1-Yr Domain & Hosting",
    idealFor:
      "Designed for established brands wanting richer service pages and stronger online visibility.",
    badge: "8–10 Pages",
    features: [
      "Up to 8–10 standard structured pages",
      "Google Business Profile + Review QR setup",
      "Enhanced WhatsApp routing & enquiry forms",
      "On-page SEO headings & metadata setup",
      "1 year domain & hosting included",
    ],
    ctaText: "Select Growth Plan",
  },
  {
    id: "advanced-growth",
    name: "Advanced Growth Plan",
    price: "₹11,999+",
    priceNote: "Custom Scope · Separate Quotation",
    idealFor:
      "For businesses requiring custom layouts, online booking, storefronts, or admin dashboards.",
    badge: "Custom Scope",
    features: [
      "Custom multi-page architecture & interactive UI",
      "Booking, enquiry workflow, or catalog modules",
      "Google Business Profile + digital growth setup",
      "Custom dashboard or backend scoping",
      "1 year domain & hosting included",
    ],
    ctaText: "Request Custom Quote",
  },
];

export const comparisonTable: ComparisonRow[] = [
  {
    feature: "Pages Included",
    landingPage: "1 Focused Page",
    starter: "Up to 5 Pages",
    onlinePresence: "Up to 5 Pages",
    businessGrowth: "8–10 Pages",
    advancedGrowth: "Custom Scope",
  },
  {
    feature: "Mobile-Responsive Design",
    landingPage: true,
    starter: true,
    onlinePresence: true,
    businessGrowth: true,
    advancedGrowth: true,
  },
  {
    feature: "1-Year Domain & Hosting",
    landingPage: true,
    starter: true,
    onlinePresence: true,
    businessGrowth: true,
    advancedGrowth: true,
  },
  {
    feature: "WhatsApp & Enquiry Integration",
    landingPage: true,
    starter: true,
    onlinePresence: true,
    businessGrowth: "Enhanced",
    advancedGrowth: "Custom Routing",
  },
  {
    feature: "Google Business Profile Setup & Optimization",
    landingPage: false,
    starter: false,
    onlinePresence: true,
    businessGrowth: true,
    advancedGrowth: true,
  },
  {
    feature: "Google Review Link & QR Print File",
    landingPage: false,
    starter: false,
    onlinePresence: true,
    businessGrowth: true,
    advancedGrowth: true,
  },
  {
    feature: "On-Page SEO Structure",
    landingPage: "Basic",
    starter: "Basic",
    onlinePresence: "Standard",
    businessGrowth: "Full On-Page",
    advancedGrowth: "Full + Custom",
  },
  {
    feature: "Booking / CRM / Custom Admin Modules",
    landingPage: false,
    starter: false,
    onlinePresence: false,
    businessGrowth: false,
    advancedGrowth: "Scoped Separately",
  },
];

export const individualServices: IndividualServiceItem[] = [
  {
    id: "google-review-qr",
    name: "Google Review QR System",
    category: "Digital Presence",
    price: "₹499",
    note: "Direct Google Review link plus print-ready branded QR design.",
  },
  {
    id: "gbp-setup",
    name: "Google Business Profile Setup",
    category: "Digital Presence",
    price: "₹999",
    note: "Complete profile creation, categories, hours, and verified listing preparation.",
  },
  {
    id: "gbp-optimization",
    name: "Google Business Profile Optimization",
    category: "Digital Presence",
    price: "₹1,499",
    note: "Keyword-structured service descriptions, photo organization, and search visibility tuning.",
  },
  {
    id: "landing-page",
    name: "Professional Landing Page",
    category: "Website Development",
    price: "₹2,999",
    note: "High-clarity single-page website built for offers, campaigns, or service launches.",
  },
  {
    id: "business-website",
    name: "Business Website",
    category: "Website Development",
    price: "₹4,999",
    note: "Up to 5 responsive pages with 1-year domain and hosting included.",
  },
  {
    id: "ecommerce-website",
    name: "E-commerce Website",
    category: "Website Development",
    price: "₹9,999+",
    note: "Product storefront and ordering workflow; final cost depends on catalog & payment scope.",
  },
  {
    id: "custom-systems",
    name: "Custom Business Systems",
    category: "Systems & Automation",
    price: "Custom Quote",
    note: "Booking workflows, enquiry CRM, and admin panels quoted according to feasibility and scope.",
  },
];

export const monthlyMaintenancePlans: MonthlyMaintenancePlan[] = [
  {
    id: "basic-care",
    name: "Basic Maintenance",
    price: "₹499",
    period: "/month",
    description:
      "Periodic uptime checks, minor text/image updates, and ongoing hosting support when required.",
  },
  {
    id: "business-care",
    name: "Business Maintenance",
    price: "₹999",
    period: "/month",
    description:
      "Priority content updates, regular backups, speed checks, and seasonal promotional edits.",
  },
  {
    id: "advanced-care",
    name: "Advanced Maintenance",
    price: "₹1,499+",
    period: "/month",
    description:
      "Dedicated support for e-commerce catalogs, booking systems, or growing custom web applications.",
  },
];

export const pricingPolicies: string[] = [
  "Projects begin with 50% advance payment against an agreed scope, with the remaining 50% due before final deployment and handover.",
  "All five website packages include 1 year of domain and hosting; subsequent annual renewals are billed separately.",
  "Monthly maintenance is strictly optional and not forced into package pricing.",
  "Additional pages, third-party integrations, or extra features outside the agreed written scope are quoted separately.",
  "Advertising spend for Meta/Google campaigns is always paid separately from ZivDev service fees.",
  "We follow transparent engineering and visibility practices with no exaggerated or guaranteed lead claims.",
];

export const coreServiceCategories: CoreServiceCategory[] = [
  {
    id: "website-development",
    num: "01",
    title: "Website Development",
    items: ["Landing Pages", "Business Websites", "E-commerce Websites", "Premium Websites"],
  },
  {
    id: "business-systems-automation",
    num: "02",
    title: "Business Systems & Automation",
    items: ["Custom Software & Systems", "Booking & Enquiry Systems", "CRM & Admin Dashboards"],
  },
  {
    id: "digital-presence-growth",
    num: "03",
    title: "Digital Presence & Growth",
    items: [
      "Google Business Profile Creation & Optimization",
      "Google Review QR Systems",
      "Online Visibility & Campaign Support",
    ],
  },
];

export const coreServicesList: CoreServiceItem[] = [
  {
    slug: "landing-pages",
    num: "01",
    categoryId: "website-development",
    categoryLabel: "Website Development",
    title: "Landing Pages",
    description:
      "Focused single-page websites structured to present a clear offer, build customer confidence, and capture WhatsApp or form enquiries.",
    elements: [
      "Clear above-the-fold headline & offer framing",
      "Fast mobile load & responsive layout",
      "Direct WhatsApp & enquiry capture",
    ],
    image: "/assets/aistudio/landing_page_1_7f2ec674.jpg",
    imageBg: "#041510",
    ctaLabel: "Enquire Landing Page",
    ctaPath: "/start-a-project?bundle=Starter%20Website%20Plan",
  },
  {
    slug: "business-websites",
    num: "02",
    categoryId: "website-development",
    categoryLabel: "Website Development",
    title: "Business Websites",
    description:
      "Multi-page responsive websites for clinics, service businesses, hospitality, and modern brands that want strong credibility online.",
    elements: [
      "Dedicated Home, About, Services & Contact structure",
      "Google Maps & enquiry routing setup",
      "1-year domain & hosting included in packages",
    ],
    image: "/assets/aistudio/business_website_b2a38a8a.jpg",
    imageBg: "#041510",
    ctaLabel: "View Website Packages",
    ctaPath: "/pricing",
  },
  {
    slug: "ecommerce-websites",
    num: "03",
    categoryId: "website-development",
    categoryLabel: "Website Development",
    title: "E-commerce Websites",
    description:
      "Clean online storefronts designed for browsing products effortlessly, organizing categories, and managing customer orders smoothly.",
    elements: [
      "Structured product catalog & category filters",
      "Mobile-first shopping & checkout/WhatsApp order flow",
      "Manageable inventory & product showcase",
    ],
    image: "/assets/aistudio/queen_gallery_9443f701.png",
    imageBg: "#06211A",
    ctaLabel: "Discuss Storefront",
    ctaPath: "/start-a-project?bundle=E-commerce%20Website",
  },
  {
    slug: "premium-websites",
    num: "04",
    categoryId: "website-development",
    categoryLabel: "Website Development",
    title: "Premium Websites",
    description:
      "Distinctive, motion-crafted web experiences built from scratch for ambitious brands that want standout presentation and polish.",
    elements: [
      "Bespoke visual direction & editorial typography",
      "Smooth GPU-friendly interactive animations",
      "Tailored multi-page user journeys",
    ],
    image: "/assets/aistudio/premium_websitre_1_494c4b9b.jpg",
    imageBg: "#041510",
    ctaLabel: "Plan Custom Website",
    ctaPath: "/start-a-project?bundle=Advanced%20Growth%20Plan",
  },
  {
    slug: "google-business-profile",
    num: "05",
    categoryId: "digital-presence-growth",
    categoryLabel: "Digital Presence",
    title: "Google Business Profile & Growth",
    description:
      "Complete Google Business Profile creation, search optimization, and branded Google Review QR systems so customers find and trust you online.",
    elements: [
      "Profile setup, categories & service listings",
      "Print-ready Google Review QR & short link",
      "Google Search visibility & campaign support",
    ],
    image: "/assets/aistudio/google_business_profile_17e2b124.jpg",
    imageBg: "#FFFFFF",
    ctaLabel: "Boost Online Presence",
    ctaPath: "/start-a-project?bundle=Online%20Presence%20Package",
  },
  {
    slug: "custom-software-systems",
    num: "06",
    categoryId: "business-systems-automation",
    categoryLabel: "Systems & Automation",
    title: "Custom Software & Systems",
    description:
      "Practical custom software, booking engines, enquiry trackers, and admin dashboards built specifically around how your business operates.",
    elements: [
      "Custom booking, scheduling & enquiry workflows",
      "Role-based admin panels & CRM tracking",
      "Scoped around operational feasibility",
    ],
    image: "/assets/aistudio/custom_software___system_605bda81.png",
    imageBg: "#06211A",
    ctaLabel: "Request Custom Scope",
    ctaPath: "/start-a-project?bundle=Custom",
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "queen-gallery",
    title: "Queen Gallery",
    category: "E-Commerce",
    liveUrl: "https://queen-gallery.vercel.app/",
    image: "/assets/aistudio/queen_gallery_9443f701.png",
  },
  {
    id: "gayatri-dental",
    title: "Gayatri Dental Clinic",
    category: "Healthcare",
    liveUrl: "https://gayatri-dental-clinic.vercel.app/",
    image: "/assets/aistudio/gyatri_dental_d2554205.png",
  },
  {
    id: "roofpro-dallas",
    title: "Roofpro Dallas",
    category: "Construction & Roofing",
    liveUrl: "https://dallas-roofing-orcin.vercel.app/",
    image: "/assets/aistudio/dallas_roofing_5798c35d.png",
  },
  {
    id: "chetan-dance",
    title: "Chetan Dance & Fitness Studio",
    category: "Fitness",
    liveUrl: "https://chetan-dance-fitness-studio.vercel.app/",
    image: "/assets/aistudio/chetan_dance_c9c90255.png",
  },
  {
    id: "sungava-resort",
    title: "Sungava Resort & Spa",
    category: "Hospitality",
    liveUrl: "https://sungava-resort-spa.ai.studio/",
    image: "/assets/aistudio/sungava_6a90019d.png",
  },
  {
    id: "infinity-store",
    title: "Infinity Store",
    category: "E-Commerce",
    liveUrl: "https://infinitystore-xi.vercel.app/",
    image: infinityStoreImg,
  },
  {
    id: "fitness-gym",
    title: "Fitness Gym",
    category: "Fitness",
    liveUrl: "https://gymwebsite.musichubyt48.workers.dev/",
    image: fitnessGymImg,
  },
  {
    id: "ab-construction",
    title: "A B Construction",
    category: "Construction & Roofing",
    liveUrl: "https://abconstrution.com/",
    image: constructionImg,
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    phase: "Discovery",
    name: "Understand Your Business",
    tagline: "Requirements, customers & real objectives",
    duration: "Day 1–2",
    description:
      "We start by learning what your business offers, who your customers are, and what practical outcome you need.",
    deliverables: [
      "Written project scope & page plan",
      "Required content & asset checklist",
      "Clear milestone schedule",
    ],
  },
  {
    number: "02",
    phase: "Planning",
    name: "Structure & Information Flow",
    tagline: "Organizing pages before design starts",
    duration: "Day 2–3",
    description:
      "We map navigation, service presentation, and contact or enquiry flows so visitors find what they need quickly.",
    deliverables: [
      "Sitemap & section hierarchy",
      "Enquiry & WhatsApp CTA placement",
      "Custom system logic plan (if applicable)",
    ],
  },
  {
    number: "03",
    phase: "Design",
    name: "Clean Visual Interface",
    tagline: "Brand-aligned responsive layout",
    duration: "Day 4–7",
    description:
      "We craft a clean, modern layout across desktop and mobile that builds immediate trust with your audience.",
    deliverables: [
      "Desktop & mobile responsive layout",
      "Typography & brand color palette alignment",
      "Interactive preview for client review",
    ],
  },
  {
    number: "04",
    phase: "Build",
    name: "Frontend & System Engineering",
    tagline: "Fast, reliable implementation",
    duration: "Day 7–14",
    description:
      "We build your website, forms, Google Business links, or custom booking and management tools with clean engineering.",
    deliverables: [
      "Responsive interactive pages",
      "Validated enquiry & WhatsApp integration",
      "Custom workflows scoped per agreement",
    ],
  },
  {
    number: "05",
    phase: "Review",
    name: "Testing & Refinements",
    tagline: "Cross-device & speed verification",
    duration: "Day 14–16",
    description:
      "Every page, button, link, and form is tested across mobile and desktop screens with your feedback applied.",
    deliverables: [
      "Mobile & browser compatibility check",
      "On-page metadata & SEO structure verification",
      "Agreed scope refinement round",
    ],
  },
  {
    number: "06",
    phase: "Launch",
    name: "Domain, Hosting & Go-Live",
    tagline: "Deployment & SSL setup",
    duration: "Launch Day",
    description:
      "We connect your domain, configure SSL and hosting, verify forms, and publish your live website smoothly.",
    deliverables: [
      "Live custom domain deployment with SSL",
      "Google Business Profile link connection",
      "Verified live form delivery",
    ],
  },
  {
    number: "07",
    phase: "Support",
    name: "Handover & Optional Care",
    tagline: "Post-launch guidance & maintenance",
    duration: "Ongoing",
    description:
      "We walk you through everything after launch and remain available for optional monthly maintenance whenever needed.",
    deliverables: [
      "Client handover & quick usage walkthrough",
      "Optional monthly care from ₹499/mo",
      "Future feature expansion support",
    ],
  },
];

export const faqData: FaqItem[] = [
  {
    id: "faq-cost",
    category: "Pricing & Scope",
    question: "How much does a website package cost?",
    answer:
      "Our five website packages are Professional Landing Page (₹2,999 for 1 focused page), Starter Website Plan (₹4,999 for up to 5 pages), Online Presence Package (₹5,999 — our Main Launch Package with Website + Google Business Profile + Review QR), Business Growth Plan (₹7,999 for 8–10 pages), and Advanced Growth Plan (₹11,999+ for custom scope). Standalone services start at ₹499.",
  },
  {
    id: "faq-hosting",
    category: "Technical & Hosting",
    question: "Is domain and hosting included in the package?",
    answer:
      "Yes. All stated website packages include 1 year of domain and hosting with SSL setup. Renewal charges apply separately after the included first year.",
  },
  {
    id: "faq-payment",
    category: "Pricing & Scope",
    question: "What are your payment terms?",
    answer:
      "Work starts with a 50% advance payment once the written project scope is finalized. The remaining 50% is settled prior to live deployment and handover.",
  },
  {
    id: "faq-maintenance",
    category: "Technical & Hosting",
    question: "Do I have to pay for monthly maintenance?",
    answer:
      "No. Monthly maintenance is completely optional and separate from website packages. If you want regular updates, backups, or ongoing care, optional plans start at ₹499/month.",
  },
  {
    id: "faq-timeline",
    category: "Process & Delivery",
    question: "How long does it take to launch a business website?",
    answer:
      "Most landing pages and starter business websites launch within 1–2 weeks once content and business details are shared. Larger 8–10 page or custom-scoped builds generally take 2–4 weeks.",
  },
  {
    id: "faq-custom",
    category: "Capabilities",
    question: "Can you build booking workflows, CRM dashboards, or custom software?",
    answer:
      "Yes. Beyond standard websites and Google Business Profile services, ZivDev develops custom booking engines, enquiry trackers, and admin dashboards tailored around your operational workflow, scoped and quoted based on feasibility.",
  },
];
