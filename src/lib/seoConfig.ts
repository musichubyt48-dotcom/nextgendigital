export const SITE_ORIGIN = "https://www.zivdev.in";
export const SITE_URL = "https://www.zivdev.in/";
export const OG_IMAGE_URL = `${SITE_ORIGIN}/og-image.png`;
export const LOGO_URL = `${SITE_ORIGIN}/logo.svg`;

export const TARGET_AREAS = [
  "Siliguri",
  "North Bengal",
  "Darjeeling",
  "Kalimpong",
  "West Bengal",
  "Sikkim",
  "Gangtok",
  "Namchi",
  "Jorethang",
  "India",
  "Worldwide",
];

export interface RouteSeoMeta {
  path: string;
  canonical: string;
  title: string;
  description: string;
  ogType: "website" | "article";
  robots: string;
  breadcrumbs: Array<{ name: string; item: string }>;
  pageType: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}

export const ROUTE_SEO_MAP: Record<string, RouteSeoMeta> = {
  "/": {
    path: "/",
    canonical: `${SITE_ORIGIN}/`,
    title: "ZIVDEV — Website Development Company in Siliguri & Sikkim",
    description:
      "ZIVDEV builds fast business websites, e-commerce stores & custom systems for Siliguri, Gangtok, Sikkim, North Bengal & global brands.",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumbs: [{ name: "Home", item: `${SITE_ORIGIN}/` }],
    pageType: "WebPage",
  },
  "/about": {
    path: "/about",
    canonical: `${SITE_ORIGIN}/about`,
    title: "About ZIVDEV — Web Studio for Siliguri, Sikkim & Beyond",
    description:
      "Meet Ashutosh Kumar Srivastava, founder of ZIVDEV. We build custom websites, business systems & digital presence for North Bengal, Sikkim & global brands.",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "About", item: `${SITE_ORIGIN}/about` },
    ],
    pageType: "AboutPage",
  },
  "/services": {
    path: "/services",
    canonical: `${SITE_ORIGIN}/services`,
    title: "Web Design, E-commerce & Systems | ZIVDEV Services",
    description:
      "Explore ZIVDEV services: landing pages, business & e-commerce websites, custom software, booking systems & Google Business Profile optimization.",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "Services", item: `${SITE_ORIGIN}/services` },
    ],
    pageType: "CollectionPage",
  },
  "/work": {
    path: "/work",
    canonical: `${SITE_ORIGIN}/work`,
    title: "Our Work — Live Client Websites Built by ZIVDEV",
    description:
      "Explore live websites built by ZIVDEV across hospitality, e-commerce, healthcare, fitness, and construction for growing businesses.",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "Work", item: `${SITE_ORIGIN}/work` },
    ],
    pageType: "CollectionPage",
  },
  "/pricing": {
    path: "/pricing",
    canonical: `${SITE_ORIGIN}/pricing`,
    title: "Website Development Pricing & Business Packages | ZIVDEV",
    description:
      "Transparent website plans from ₹2,999 and Online Business Packages from ₹5,999 with 1-year domain & hosting included. Optional maintenance from ₹499/mo.",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "Pricing", item: `${SITE_ORIGIN}/pricing` },
    ],
    pageType: "WebPage",
  },
  "/contact": {
    path: "/contact",
    canonical: `${SITE_ORIGIN}/contact`,
    title: "Contact ZIVDEV — Website Designer for Siliguri & Sikkim",
    description:
      "Contact ZIVDEV via WhatsApp, phone, or brief form for business websites, e-commerce stores & digital systems in Siliguri, Sikkim, Gangtok & North Bengal.",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "Contact", item: `${SITE_ORIGIN}/contact` },
    ],
    pageType: "ContactPage",
  },
  "/start-a-project": {
    path: "/start-a-project",
    canonical: `${SITE_ORIGIN}/start-a-project`,
    title: "Start a Website Project — Request Scope & Quote | ZIVDEV",
    description:
      "Share your project scope, package preference & timeline with ZIVDEV. Clear milestones and a direct 24-hour response for businesses across India.",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "Start a Project", item: `${SITE_ORIGIN}/start-a-project` },
    ],
    pageType: "WebPage",
  },
  "/website-development-siliguri": {
    path: "/website-development-siliguri",
    canonical: `${SITE_ORIGIN}/website-development-siliguri`,
    title: "Website Development Company in Siliguri | ZIVDEV",
    description:
      "Custom website development in Siliguri & North Bengal for clinics, real estate, coaching, and local services across Darjeeling & Kalimpong.",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "Services", item: `${SITE_ORIGIN}/services` },
      { name: "Siliguri & North Bengal", item: `${SITE_ORIGIN}/website-development-siliguri` },
    ],
    pageType: "WebPage",
  },
  "/ecommerce-website-development-siliguri": {
    path: "/ecommerce-website-development-siliguri",
    canonical: `${SITE_ORIGIN}/ecommerce-website-development-siliguri`,
    title: "E-commerce Website Development in Siliguri | ZIVDEV",
    description:
      "Launch a fast online store in Siliguri & North Bengal from ₹9,999 with product catalogs, WhatsApp ordering, mobile checkout & 1-year domain & hosting.",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "Services", item: `${SITE_ORIGIN}/services` },
      {
        name: "E-commerce in Siliguri",
        item: `${SITE_ORIGIN}/ecommerce-website-development-siliguri`,
      },
    ],
    pageType: "WebPage",
  },
  "/website-development-sikkim": {
    path: "/website-development-sikkim",
    canonical: `${SITE_ORIGIN}/website-development-sikkim`,
    title: "Website Development in Sikkim & Designer in Gangtok | ZIVDEV",
    description:
      "Website design & booking systems for Gangtok, Namchi, Jorethang & Sikkim resorts, homestays, tour operators & local businesses. Built fast for mobile.",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "Services", item: `${SITE_ORIGIN}/services` },
      { name: "Sikkim & Gangtok", item: `${SITE_ORIGIN}/website-development-sikkim` },
    ],
    pageType: "WebPage",
  },
  "/privacy-policy": {
    path: "/privacy-policy",
    canonical: `${SITE_ORIGIN}/privacy-policy`,
    title: "Privacy Policy | ZIVDEV",
    description:
      "Read ZIVDEV's Privacy Policy covering project confidentiality, client contact details, and data security practices.",
    ogType: "website",
    robots: "index, follow",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "Privacy Policy", item: `${SITE_ORIGIN}/privacy-policy` },
    ],
    pageType: "WebPage",
  },
  "/terms-and-conditions": {
    path: "/terms-and-conditions",
    canonical: `${SITE_ORIGIN}/terms-and-conditions`,
    title: "Terms & Conditions | ZIVDEV",
    description:
      "Review ZIVDEV's commercial terms, milestone payment policy, intellectual property ownership, and post-launch support standards.",
    ogType: "website",
    robots: "index, follow",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "Terms & Conditions", item: `${SITE_ORIGIN}/terms-and-conditions` },
    ],
    pageType: "WebPage",
  },
  "/cancellation-refund": {
    path: "/cancellation-refund",
    canonical: `${SITE_ORIGIN}/cancellation-refund`,
    title: "Cancellation & Refund Policy | ZIVDEV",
    description:
      "Understand ZIVDEV's cancellation and milestone refund terms for website development and custom digital projects.",
    ogType: "website",
    robots: "index, follow",
    breadcrumbs: [
      { name: "Home", item: `${SITE_ORIGIN}/` },
      { name: "Cancellation & Refund Policy", item: `${SITE_ORIGIN}/cancellation-refund` },
    ],
    pageType: "WebPage",
  },
};

export function normalizeRoutePath(rawPath: string): string {
  const pathOnly = rawPath.split("?")[0].split("#")[0].trim() || "/";
  if (pathOnly.startsWith("/work")) return "/work";
  if (pathOnly !== "/" && pathOnly.endsWith("/")) {
    return pathOnly.slice(0, -1);
  }
  return pathOnly;
}

export function getRouteSeoMeta(rawPath: string): RouteSeoMeta {
  const clean = normalizeRoutePath(rawPath);
  if (ROUTE_SEO_MAP[clean]) {
    return ROUTE_SEO_MAP[clean];
  }
  return {
    ...ROUTE_SEO_MAP["/"],
    robots: "noindex, follow",
  };
}

export function buildStructuredDataGraph(rawPath: string) {
  const meta = getRouteSeoMeta(rawPath);
  const cleanPath = normalizeRoutePath(rawPath);

  const logoObject = {
    "@type": "ImageObject",
    url: LOGO_URL,
    contentUrl: LOGO_URL,
    width: { "@type": "QuantitativeValue", value: 512, unitCode: "PX" },
    height: { "@type": "QuantitativeValue", value: 512, unitCode: "PX" },
    caption: "ZIVDEV logo",
  };

  const organization = {
    "@type": "Organization",
    "@id": `${SITE_ORIGIN}/#organization`,
    name: "ZIVDEV",
    alternateName: "ZIVDEV Studio",
    url: SITE_URL,
    logo: logoObject,
    image: logoObject,
    description:
      "ZIVDEV is a professional website development and digital systems studio founded by Ashutosh Kumar Srivastava, serving businesses in Siliguri, Sikkim, Gangtok, Darjeeling, Kalimpong, North Bengal, and worldwide.",
    foundingDate: "2024",
    founder: {
      "@type": "Person",
      name: "Ashutosh Kumar Srivastava",
      jobTitle: "Founder & Web Developer",
      url: `${SITE_ORIGIN}/about`,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+91 8509332038",
        email: "zivdevofficial@gmail.com",
        areaServed: ["IN", "Global"],
        availableLanguage: ["en", "hi"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
      addressRegion: "West Bengal",
    },
    sameAs: [
      "https://wa.me/918509332038",
      "https://www.instagram.com/zivdevofficial?stkn=dDVtNHN6OGVrbHZ4",
    ],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_ORIGIN}/#website`,
    url: SITE_URL,
    name: "ZIVDEV",
    description:
      "Professional website development, e-commerce stores, custom booking systems, and Google Business Profile optimization.",
    inLanguage: "en",
    publisher: { "@id": `${SITE_ORIGIN}/#organization` },
  };

  const professionalService = {
    "@type": "ProfessionalService",
    "@id": `${SITE_ORIGIN}/#professional-service`,
    name: "ZIVDEV",
    description:
      "Website development company and digital systems studio serving Siliguri, Gangtok, Namchi, Jorethang, Darjeeling, Kalimpong, North Bengal, Sikkim, and remote clients globally.",
    url: SITE_URL,
    image: OG_IMAGE_URL,
    priceRange: "₹₹",
    telephone: "+91 8509332038",
    email: "zivdevofficial@gmail.com",
    areaServed: TARGET_AREAS.map((area) => ({
      "@type": area === "India" ? "Country" : "Place",
      name: area,
    })),
    serviceType: [
      "Website Development",
      "Website Design",
      "E-commerce Website Development",
      "Custom Business Systems & Booking Workflows",
      "Google Business Profile Optimization",
    ],
    provider: { "@id": `${SITE_ORIGIN}/#organization` },
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
      addressRegion: "West Bengal",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
  };

  const breadcrumbList = {
    "@type": "BreadcrumbList",
    "@id": `${meta.canonical}#breadcrumbs`,
    itemListElement: meta.breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };

  const currentPage = {
    "@type": meta.pageType,
    "@id": `${meta.canonical}#webpage`,
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    about: { "@id": `${SITE_ORIGIN}/#organization` },
    inLanguage: "en",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: OG_IMAGE_URL,
      contentUrl: OG_IMAGE_URL,
      width: { "@type": "QuantitativeValue", value: 1200, unitCode: "PX" },
      height: { "@type": "QuantitativeValue", value: 630, unitCode: "PX" },
      caption: "ZIVDEV Website Development Studio",
    },
    breadcrumb: { "@id": `${meta.canonical}#breadcrumbs` },
  };

  const graphNodes: Record<string, unknown>[] = [
    organization,
    website,
    professionalService,
    breadcrumbList,
    currentPage,
  ];

  if (cleanPath === "/" || cleanPath === "/pricing") {
    graphNodes.push({
      "@type": "FAQPage",
      "@id": `${meta.canonical}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How much do website plans and online business packages cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Standalone Website Development plans include Professional Landing Page (₹2,999), Starter Website Plan (₹4,999), E-commerce Website (₹9,999), Business Website Plan (₹10,999), and Advanced Website Plan (₹15,999+). Online Business Packages are Online Presence Package (₹5,999), Business Growth Package (₹12,999), and Advanced Growth Package (₹19,999). Stated plans include 1 year of domain and hosting.",
          },
        },
        {
          "@type": "Question",
          name: "Is domain and hosting included in the package?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. All stated website plans and online business packages include 1 year of domain and hosting with SSL setup. Renewal charges apply separately after the included first year.",
          },
        },
        {
          "@type": "Question",
          name: "Do you build websites for businesses in Siliguri, North Bengal, and Sikkim?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. ZIVDEV builds custom business websites, e-commerce storefronts, hotel booking flows, and Google Business Profile setups for businesses in Siliguri, Gangtok, Namchi, Jorethang, Darjeeling, Kalimpong, North Bengal, Sikkim, and remotely worldwide.",
          },
        },
      ],
    });
  }

  if (cleanPath === "/work") {
    graphNodes.push({
      "@type": "ItemList",
      "@id": `${SITE_ORIGIN}/work#portfolio-list`,
      name: "Live Client Websites Built by ZIVDEV",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Queen Gallery",
          url: "https://queen-gallery.vercel.app/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Gayatri Dental Clinic",
          url: "https://gayatri-dental-clinic.vercel.app/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Roofpro Dallas",
          url: "https://dallas-roofing-orcin.vercel.app/",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Chetan Dance & Fitness Studio",
          url: "https://chetan-dance-fitness-studio.vercel.app/",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Sungava Resort & Spa",
          url: "https://sungava-resort-spa.ai.studio/",
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "Infinity Store",
          url: "https://infinitystore-xi.vercel.app/",
        },
        {
          "@type": "ListItem",
          position: 7,
          name: "Fitness Gym",
          url: "https://gymwebsite.musichubyt48.workers.dev/",
        },
        {
          "@type": "ListItem",
          position: 8,
          name: "A B Construction",
          url: "https://abconstrution.com/",
        },
      ],
    });
  }

  if (cleanPath === "/website-development-siliguri") {
    graphNodes.push({
      "@type": "Service",
      "@id": `${SITE_ORIGIN}/website-development-siliguri#service`,
      name: "Website Development Company in Siliguri & North Bengal",
      serviceType: "Website Development & Business Systems",
      provider: { "@id": `${SITE_ORIGIN}/#organization` },
      areaServed: ["Siliguri", "North Bengal", "Darjeeling", "Kalimpong", "West Bengal"],
      description:
        "Custom website design, landing pages, corporate portals, clinic appointment websites, and Google Business Profile optimization for Siliguri and North Bengal businesses.",
      url: `${SITE_ORIGIN}/website-development-siliguri`,
    });
  }

  if (cleanPath === "/ecommerce-website-development-siliguri") {
    graphNodes.push({
      "@type": "Service",
      "@id": `${SITE_ORIGIN}/ecommerce-website-development-siliguri#service`,
      name: "E-commerce Website Development in Siliguri & North Bengal",
      serviceType: "E-commerce Website Development",
      provider: { "@id": `${SITE_ORIGIN}/#organization` },
      areaServed: ["Siliguri", "North Bengal", "Darjeeling", "Kalimpong", "West Bengal"],
      description:
        "Mobile-first online storefronts, product catalog websites, and WhatsApp-connected ordering systems starting at ₹9,999 with 1-year domain and hosting included.",
      offers: {
        "@type": "Offer",
        price: "9999",
        priceCurrency: "INR",
        url: `${SITE_ORIGIN}/pricing`,
      },
      url: `${SITE_ORIGIN}/ecommerce-website-development-siliguri`,
    });
  }

  if (cleanPath === "/website-development-sikkim") {
    graphNodes.push({
      "@type": "Service",
      "@id": `${SITE_ORIGIN}/website-development-sikkim#service`,
      name: "Website Development in Sikkim & Website Designer in Gangtok",
      serviceType: "Hospitality, Tourism & Business Website Design",
      provider: { "@id": `${SITE_ORIGIN}/#organization` },
      areaServed: ["Sikkim", "Gangtok", "Namchi", "Jorethang"],
      description:
        "Fast, mobile-friendly websites, direct room booking enquiry systems, and Google Business Profile optimization for hotels, homestays, tour operators, and businesses across Gangtok, Namchi, Jorethang, and Sikkim.",
      url: `${SITE_ORIGIN}/website-development-sikkim`,
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graphNodes,
  };
}
