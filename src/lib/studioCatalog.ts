import infinityStoreImg from "@/assets/opt/infinity_store.webp";
import fitnessGymImg from "@/assets/opt/fitness_gym.webp";
import constructionImg from "@/assets/project-construction.webp";

export interface PricingPlan {
  id: string;
  name: string;
  title?: string;
  price: string;
  priceNote: string;
  idealFor: string;
  features: string[];
  ctaText: string;
  isFeatured?: boolean;
  badge?: string;
  footnote?: string;
}

export interface ComparisonRow {
  feature: string;
  onlinePresence: boolean | string;
  businessGrowth: boolean | string;
  advancedGrowth: boolean | string;
}

export interface WebsiteComparisonRow {
  feature: string;
  landingPage: boolean | string;
  starter: boolean | string;
  ecommerce: boolean | string;
  business: boolean | string;
  advanced: boolean | string;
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
  summary: string;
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

/**
 * Category 1: Website Development (Standalone Website Plans)
 */
export const websiteDevelopmentPlans: PricingPlan[] = [
  {
    id: "landing-page",
    name: "Professional Landing Page",
    price: "₹2,999",
    priceNote: "Single Page · 1-Yr Domain & Hosting",
    idealFor:
      "A professional single-page website designed to introduce a business, present its services, and provide customers with a clear way to contact the business.",
    badge: "1 Focused Page",
    features: [
      "Single-page responsive website layout",
      "Business & service introduction sections",
      "Clear customer contact & WhatsApp setup",
      "Clean mobile-friendly layout & fast load",
      "1 year domain & hosting included",
    ],
    ctaText: "Select Landing Page",
  },
  {
    id: "starter-website",
    name: "Starter Website Plan",
    price: "₹4,999",
    priceNote: "Up to 5 Pages · 1-Yr Domain & Hosting",
    idealFor:
      "A professional starter website for small businesses that need a clean, responsive, and credible online presence.",
    badge: "Up to 5 Pages",
    features: [
      "Up to 5 standard responsive pages",
      "Clean & credible business presentation",
      "Direct WhatsApp & enquiry contact form",
      "Google Maps embed & social profile links",
      "1 year domain & hosting included",
    ],
    ctaText: "Select Starter Plan",
  },
  {
    id: "business-website-plan",
    name: "Business Website Plan",
    price: "₹10,999",
    priceNote: "Multi-Page · 1-Yr Domain & Hosting",
    idealFor:
      "A more comprehensive website designed for businesses that need detailed service presentation, multiple pages, and a professional customer experience.",
    isFeatured: true,
    badge: "Popular · Multi-Page",
    features: [
      "Detailed multi-page responsive architecture",
      "Comprehensive service & offerings presentation",
      "WhatsApp & structured customer enquiry forms",
      "Professional UI & customer navigation flow",
      "1 year domain & hosting included",
    ],
    ctaText: "Select Business Plan",
  },
  {
    id: "advanced-website-plan",
    name: "Advanced Website Plan",
    price: "₹15,999+",
    priceNote: "Custom Scope · 1-Yr Domain & Hosting",
    idealFor:
      "A customized website solution with an integrated admin panel for businesses requiring advanced design, functionality, integrations, and business-specific features.",
    badge: "Custom Scope + Admin",
    features: [
      "Advanced custom website design & architecture",
      "Dedicated admin panel for easy management",
      "Business-specific features & interactive modules",
      "Booking, enquiry workflows, or integrations",
      "Tailored multi-page user experience",
      "1 year domain & hosting included",
    ],
    ctaText: "Select Advanced Plan",
  },
  {
    id: "ecommerce-website",
    name: "E-commerce Website",
    price: "₹9,999",
    priceNote: "Online Store · 1-Yr Domain & Hosting",
    idealFor:
      "A professional online store designed for product-based businesses that want to showcase products and establish an online shopping experience.",
    badge: "Online Store",
    features: [
      "Product showcase & organized categories",
      "Clean mobile-first online shopping layout",
      "Product detail views & enquiry/order flow",
      "WhatsApp & customer contact integration",
      "1 year domain & hosting included",
    ],
    ctaText: "Select E-commerce",
  },
];

/**
 * Category 2: Online Business Packages (Website + Digital Business Services)
 */
export const onlineBusinessPackages: PricingPlan[] = [
  {
    id: "online-presence",
    name: "Online Presence Package",
    title: "Establish Your Business Online.",
    price: "₹5,999",
    priceNote: "Package 01 · Includes 1-Yr Domain & Hosting",
    idealFor:
      "A professional starting point for businesses that want to build credibility, establish a stronger digital presence, and make their business information easily accessible to customers.",
    badge: "Package 01",
    features: [
      "Starter Website Plan",
      "Google Business Profile optimization",
      "Business information and contact setup",
      "WhatsApp contact integration",
      "Instagram and Facebook profile integration",
      "Google Maps integration",
      "Professional business presentation",
      "Business contact and location setup",
    ],
    footnote: "Excludes physical or custom review QR products and stands.",
    ctaText: "Choose Online Presence",
  },
  {
    id: "business-growth",
    name: "Business Growth Package",
    title: "A Complete Digital Foundation for Your Business.",
    price: "₹12,999",
    priceNote: "Package 02 · Includes 1-Yr Domain & Hosting",
    idealFor:
      "Designed for businesses that need a more comprehensive website and practical digital tools to improve their online presentation, customer engagement, and enquiry process. Combines website development with business-focused digital services.",
    isFeatured: true,
    badge: "Package 02 · Popular",
    features: [
      "Business Website with up to 9–10 pages",
      "Custom business-focused website design",
      "Services, products, rooms, facilities, or business offerings presentation",
      "WhatsApp and enquiry integration",
      "Google Business Profile optimization",
      "Google Review QR code, review link & physical QR stand",
      "Customer review link integration",
      "Instagram and Facebook integration",
      "Business contact and location setup",
      "Professional digital business presentation",
    ],
    footnote: "Includes 1-Year Domain & Hosting · Review QR link & stand included.",
    ctaText: "Choose Business Growth",
  },
  {
    id: "advanced-growth",
    name: "Advanced Growth Package",
    title: "Everything Your Business Needs to Grow Digitally.",
    price: "₹19,999",
    priceNote: "Package 03 · Complete Digital System",
    idealFor:
      "Everything in Business Growth, plus advanced customization and additional business systems. A comprehensive digital solution for businesses needing all Business Growth services alongside deeper customization and business-specific workflows.",
    badge: "Package 03 · Complete",
    features: [
      "Everything included in the Business Growth Package",
      "Advanced website customization",
      "Additional custom pages and sections, according to project scope",
      "Advanced booking or enquiry workflows",
      "Business-specific digital systems",
      "Customized business functionality",
      "Enhanced customer interaction features",
      "Advanced WhatsApp integration",
      "Additional third-party integrations, where required",
      "Enhanced user experience and website presentation",
      "Customized digital workflow implementation",
    ],
    footnote: "Most comprehensive package · Tailored scope finalized before kickoff.",
    ctaText: "Choose Advanced Growth",
  },
];

export const comparisonTable: ComparisonRow[] = [
  {
    feature: "Website Included",
    onlinePresence: "Starter Website Plan",
    businessGrowth: "Business Website (9–10 Pages)",
    advancedGrowth: "Business Growth + Custom Pages",
  },
  {
    feature: "Design & Business Presentation",
    onlinePresence: "Professional Presentation",
    businessGrowth: "Custom Business Design",
    advancedGrowth: "Advanced Customization",
  },
  {
    feature: "1-Year Domain & Hosting",
    onlinePresence: true,
    businessGrowth: true,
    advancedGrowth: true,
  },
  {
    feature: "WhatsApp & Enquiry Integration",
    onlinePresence: "WhatsApp Contact Setup",
    businessGrowth: "WhatsApp & Enquiry Integration",
    advancedGrowth: "Advanced WhatsApp & Workflows",
  },
  {
    feature: "Google Business Profile Optimization",
    onlinePresence: true,
    businessGrowth: true,
    advancedGrowth: true,
  },
  {
    feature: "Instagram, Facebook & Google Maps Setup",
    onlinePresence: true,
    businessGrowth: true,
    advancedGrowth: true,
  },
  {
    feature: "Google Review QR Code & Link Setup (Digital)",
    onlinePresence: false,
    businessGrowth: true,
    advancedGrowth: true,
  },
  {
    feature: "Physical QR Stand / Printed Review Materials",
    onlinePresence: false,
    businessGrowth: true,
    advancedGrowth: true,
  },
  {
    feature: "Advanced Booking Workflows & Business Systems",
    onlinePresence: false,
    businessGrowth: false,
    advancedGrowth: true,
  },
  {
    feature: "Third-Party Integrations & Custom Functionality",
    onlinePresence: false,
    businessGrowth: false,
    advancedGrowth: true,
  },
];

export const websiteComparisonTable: WebsiteComparisonRow[] = [
  {
    feature: "Page Scope",
    landingPage: "Single Page",
    starter: "Up to 5 Pages",
    ecommerce: "Online Store",
    business: "Multi-Page",
    advanced: "Custom Scope",
  },
  {
    feature: "Mobile & Tablet Responsive Layout",
    landingPage: true,
    starter: true,
    ecommerce: true,
    business: true,
    advanced: true,
  },
  {
    feature: "1-Year Domain & Hosting Included",
    landingPage: true,
    starter: true,
    ecommerce: true,
    business: true,
    advanced: true,
  },
  {
    feature: "WhatsApp & Customer Enquiry Setup",
    landingPage: true,
    starter: true,
    ecommerce: true,
    business: true,
    advanced: true,
  },
  {
    feature: "Google Maps & Social Profile Links",
    landingPage: false,
    starter: true,
    ecommerce: true,
    business: true,
    advanced: true,
  },
  {
    feature: "Detailed Service & Offerings Pages",
    landingPage: false,
    starter: "Standard",
    ecommerce: "Catalog Focus",
    business: true,
    advanced: true,
  },
  {
    feature: "Product Catalog & Online Shopping Flow",
    landingPage: false,
    starter: false,
    ecommerce: true,
    business: false,
    advanced: true,
  },
  {
    feature: "Dedicated Admin Panel",
    landingPage: false,
    starter: false,
    ecommerce: false,
    business: false,
    advanced: true,
  },
  {
    feature: "Custom Workflows & Integrations",
    landingPage: false,
    starter: false,
    ecommerce: false,
    business: false,
    advanced: true,
  },
];

export const individualServices: IndividualServiceItem[] = [
  {
    id: "google-review-qr",
    name: "Google Review QR System",
    category: "Digital Presence",
    price: "₹499",
    note: "Digital Google Review link setup and branded QR design.",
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
    note: "Structured business service descriptions, categories, photo organization, and profile tuning.",
  },
  {
    id: "landing-page",
    name: "Professional Landing Page",
    category: "Website Development",
    price: "₹2,999",
    note: "Single-page website to introduce your business, present services, and capture enquiries.",
  },
  {
    id: "starter-website",
    name: "Starter Website Plan",
    category: "Website Development",
    price: "₹4,999",
    note: "Clean, responsive starter website with 1-year domain and hosting included.",
  },
  {
    id: "ecommerce-website",
    name: "E-commerce Website",
    category: "Website Development",
    price: "₹9,999",
    note: "Online store designed to showcase products and establish an online shopping experience.",
  },
  {
    id: "business-website",
    name: "Business Website Plan",
    category: "Website Development",
    price: "₹10,999",
    note: "Comprehensive multi-page website with detailed service presentation and customer flow.",
  },
  {
    id: "advanced-website",
    name: "Advanced Website Plan",
    category: "Website Development",
    price: "₹15,999+",
    note: "Customized website with dedicated admin panel, advanced design, functionality, integrations, and tailored features.",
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
  "Stated website plans and online business packages include 1 year of domain and hosting; subsequent annual renewals are billed separately.",
  "Monthly maintenance is strictly optional and not forced into package pricing.",
  "Physical QR stands and review materials are included in Business Growth and Advanced Growth packages; otherwise offered separately.",
  "Additional pages, third-party integrations, or extra features outside the agreed written scope are quoted separately.",
  "We follow transparent engineering and delivery practices with no exaggerated or guaranteed lead claims.",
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
      "Focused single-page websites structured to introduce your business, present services clearly, and capture WhatsApp or form enquiries.",
    elements: [
      "Clear above-the-fold headline & offer framing",
      "Fast mobile load & responsive layout",
      "Direct WhatsApp & enquiry capture",
    ],
    image: "/assets/opt/landing_page.webp",
    imageBg: "#041510",
    ctaLabel: "Enquire Landing Page",
    ctaPath: "/start-a-project?bundle=Professional%20Landing%20Page",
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
      "1-year domain & hosting included in plans",
    ],
    image: "/assets/opt/business_website.webp",
    imageBg: "#041510",
    ctaLabel: "View Website Plans",
    ctaPath: "/pricing",
  },
  {
    slug: "ecommerce-websites",
    num: "03",
    categoryId: "website-development",
    categoryLabel: "Website Development",
    title: "E-commerce Websites",
    description:
      "Clean online storefronts designed for browsing products effortlessly, organizing categories, and establishing a smooth online shopping experience.",
    elements: [
      "Structured product catalog & category filters",
      "Mobile-first shopping & order/WhatsApp flow",
      "Manageable inventory & product showcase",
    ],
    image: "/assets/opt/queen_gallery.webp",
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
      "Distinctive, motion-crafted web experiences built from scratch for ambitious brands that want standout presentation and tailored workflows.",
    elements: [
      "Bespoke visual direction & editorial typography",
      "Smooth GPU-friendly interactive animations",
      "Tailored multi-page user journeys",
    ],
    image: "/assets/opt/premium_website.webp",
    imageBg: "#041510",
    ctaLabel: "Plan Custom Website",
    ctaPath: "/start-a-project?bundle=Advanced%20Website%20Plan",
  },
  {
    slug: "google-business-profile",
    num: "05",
    categoryId: "digital-presence-growth",
    categoryLabel: "Digital Presence",
    title: "Google Business Profile & Growth",
    description:
      "Complete Google Business Profile optimization and digital Google Review QR & link systems so customers find your business details and leave verified reviews easily.",
    elements: [
      "Profile setup, categories & service listings",
      "Digital Google Review QR code & short link setup",
      "Google Maps & social profile integration",
    ],
    image: "/assets/opt/google_business_profile.webp",
    imageBg: "#FFFFFF",
    ctaLabel: "Explore Online Packages",
    ctaPath: "/start-a-project?bundle=Business%20Growth%20Package",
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
    image: "/assets/opt/custom_software.webp",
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
    summary:
      "Visual online store showcasing curated collections with clean product browsing and mobile-first ordering.",
    liveUrl: "https://queen-gallery.vercel.app/",
    image: "/assets/opt/queen_gallery.webp",
  },
  {
    id: "gayatri-dental",
    title: "Gayatri Dental Clinic",
    category: "Healthcare",
    summary:
      "Patient-focused clinic website with clear dental service breakdowns and direct WhatsApp appointment booking.",
    liveUrl: "https://gayatri-dental-clinic.vercel.app/",
    image: "/assets/opt/gayatri_dental.webp",
  },
  {
    id: "roofpro-dallas",
    title: "Roofpro Dallas",
    category: "Construction & Roofing",
    summary:
      "Commercial and residential roofing website built around inspection requests, project proof, and quote capture.",
    liveUrl: "https://dallas-roofing-orcin.vercel.app/",
    image: "/assets/opt/dallas_roofing.webp",
  },
  {
    id: "chetan-dance",
    title: "Chetan Dance & Fitness Studio",
    category: "Fitness",
    summary:
      "Studio website highlighting class programs, schedule clarity, and streamlined trial membership enquiries.",
    liveUrl: "https://chetan-dance-fitness-studio.vercel.app/",
    image: "/assets/opt/chetan_dance.webp",
  },
  {
    id: "sungava-resort",
    title: "Sungava Resort & Spa",
    category: "Hospitality",
    summary:
      "Lightweight hospitality website presenting rooms, amenities, gallery previews, and direct stay enquiries.",
    liveUrl: "https://sungava-resort-spa.ai.studio/",
    image: "/assets/opt/sungava.webp",
  },
  {
    id: "infinity-store",
    title: "Infinity Store",
    category: "E-Commerce",
    summary:
      "Responsive online retail storefront structured around crisp product categories and quick customer enquiries.",
    liveUrl: "https://infinitystore-xi.vercel.app/",
    image: infinityStoreImg,
  },
  {
    id: "fitness-gym",
    title: "Fitness Gym",
    category: "Fitness",
    summary:
      "Membership-oriented gym website featuring training facilities, plan highlights, and direct joining enquiries.",
    liveUrl: "https://gymwebsite.musichubyt48.workers.dev/",
    image: fitnessGymImg,
  },
  {
    id: "ab-construction",
    title: "A B Construction",
    category: "Construction & Roofing",
    summary:
      "Corporate construction website showcasing completed residential and commercial builds with structured client enquiry routing.",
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
      "Page layout, speed & link verification",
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
    question: "How much do website plans and online business packages cost?",
    answer:
      "Standalone Website Development plans include Professional Landing Page (₹2,999), Starter Website Plan (₹4,999), E-commerce Website (₹9,999), Business Website Plan (₹10,999), and Advanced Website Plan (₹15,999+). Online Business Packages combining websites and digital business services are Online Presence Package (₹5,999), Business Growth Package (₹12,999 — 9–10 page website + Google Business Profile + digital Google Review QR/link setup), and Advanced Growth Package (₹19,999 — everything in Business Growth plus advanced customization and business systems).",
  },
  {
    id: "faq-hosting",
    category: "Technical & Hosting",
    question: "Is domain and hosting included in the package?",
    answer:
      "Yes. All stated website plans and online business packages include 1 year of domain and hosting with SSL setup. Renewal charges apply separately after the included first year.",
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
      "Most landing pages and starter business websites launch within 1–2 weeks once content and business details are shared. Larger 9–10 page or custom-scoped builds generally take 2–4 weeks.",
  },
  {
    id: "faq-custom",
    category: "Capabilities",
    question: "Can you build booking workflows, CRM dashboards, or custom software?",
    answer:
      "Yes. Beyond standard websites and Google Business Profile services, ZivDev develops custom booking engines, enquiry trackers, and admin dashboards tailored around your operational workflow, scoped and quoted based on feasibility.",
  },
];
