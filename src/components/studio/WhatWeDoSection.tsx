import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Target,
  Globe,
  ShoppingBag,
  Layers,
  MapPin,
  Cpu,
  TrendingUp,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { coreServiceCategories, coreServicesList } from "@/lib/studioCatalog";

interface WhatWeDoSectionProps {
  onExploreServices: () => void;
  onSelectService?: (serviceId: string) => void;
  onNavigate?: (path: string) => void;
}

const serviceIconMap: Record<string, typeof Globe> = {
  "landing-pages": Target,
  "business-websites": Globe,
  "ecommerce-websites": ShoppingBag,
  "premium-websites": Layers,
  "google-business-profile": MapPin,
  "custom-software-systems": Cpu,
};

const categoryIconMap: Record<string, typeof Globe> = {
  "website-development": Globe,
  "business-systems-automation": Cpu,
  "digital-presence-growth": TrendingUp,
};

export function WhatWeDoSection({
  onExploreServices,
  onSelectService,
  onNavigate,
}: WhatWeDoSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredServices =
    activeCategory === "all"
      ? coreServicesList
      : coreServicesList.filter((item) => item.categoryId === activeCategory);

  const handleNavigateTarget = (target: string) => {
    if (onSelectService) {
      onSelectService(target);
    } else {
      onExploreServices();
    }
  };

  return (
    <section
      id="services"
      className="py-14 sm:py-20 md:py-28 bg-[#041612] text-white border-t border-[#00D285]/15 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Animated Reveal & Accent Rule */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-10 border-b border-[#00D285]/15"
        >
          <div className="space-y-2 sm:space-y-3.5">
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#00D285] font-semibold">
              <motion.span
                initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
                className="h-px w-6 bg-[#00D285] origin-left"
              />
              <span>03 / Our Core Services</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-fluid-section font-display font-bold uppercase text-white tracking-tight leading-tight">
              Website Development,{" "}
              <span className="text-[#00D285] underline decoration-[#00D285] decoration-4 underline-offset-8">
                Systems &amp; Growth.
              </span>
            </h2>

            <p className="text-xs sm:text-base font-sans text-[#A4CBB7] max-w-2xl leading-relaxed">
              From landing pages, business websites, and{" "}
              <a
                href="/ecommerce-website-development-siliguri"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("/ecommerce-website-development-siliguri");
                  }
                }}
                className="text-white underline decoration-[#00D285]/70 underline-offset-4 hover:text-[#00D285] transition-colors"
              >
                e-commerce storefronts
              </a>{" "}
              to business automation systems and Google Business Profile optimization.
            </p>
          </div>

          <motion.a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onExploreServices();
            }}
            whileHover={shouldReduceMotion ? undefined : { x: 3 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#00D285] hover:text-white group self-start md:self-end cursor-pointer transition-colors shrink-0"
          >
            <span>Explore Full Services</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>

        {/* Animated Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] as const }}
          className="mt-6 sm:mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`relative shrink-0 px-4 py-2 rounded-lg font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeCategory === "all"
                ? "text-[#041510]"
                : "text-[#A4CBB7] hover:text-white bg-[#06211A] border border-[#00D285]/20"
            }`}
          >
            {activeCategory === "all" && (
              <motion.span
                layoutId="homeCoreServiceTab"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-[#00D285]"
              />
            )}
            <span className="relative z-10">All Core Services (06)</span>
          </button>

          {coreServiceCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative shrink-0 px-4 py-2 rounded-lg font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  isSelected
                    ? "text-[#041510]"
                    : "text-[#A4CBB7] hover:text-white bg-[#06211A] border border-[#00D285]/20"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="homeCoreServiceTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#00D285]"
                  />
                )}
                <span className="relative z-10">{cat.title}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Animated Core Service Cards Grid with Original Images on Top */}
        <motion.div
          layout
          className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const IconComponent = serviceIconMap[service.slug] || Globe;
              const isHovered = hoveredSlug === service.slug;

              return (
                <motion.a
                  key={service.slug}
                  href={`/services#${service.slug}`}
                  layout
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 28,
                    scale: shouldReduceMotion ? 1 : 0.96,
                  }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 }}
                  viewport={{ once: true, amount: 0.08 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                  transition={{
                    delay: idx * 0.07,
                    duration: 0.45,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                  onMouseEnter={() => setHoveredSlug(service.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigateTarget(service.slug);
                  }}
                  className={`group relative text-left w-full cursor-pointer rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-200 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D285] ${
                    isHovered
                      ? "bg-[#082B22] border-[#00D285]/60 shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
                      : "bg-[#06211A] border-[#00D285]/20"
                  }`}
                >
                  <div className="w-full">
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

                      {/* Animated Bottom Accent Reveal Bar */}
                      <motion.div
                        initial={false}
                        animate={{ scaleX: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
                        className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#00D285] origin-left"
                      />
                    </div>

                    {/* Card Content */}
                    <div className="p-5 sm:p-6 space-y-4">
                      {/* Index, Pillar Tag & Icon */}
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

                      {/* Title & Description */}
                      <div className="space-y-2">
                        <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight leading-snug group-hover:text-[#00D285] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A4CBB7] font-sans leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      {/* Included Elements */}
                      <ul className="space-y-1.5 pt-3 border-t border-[#00D285]/15">
                        {service.elements.map((element) => (
                          <li
                            key={element}
                            className="flex items-start gap-2 text-xs font-sans text-[#E8F7EE]/85 leading-snug"
                          >
                            <CheckCircle2 size={13} className="text-[#00D285] shrink-0 mt-0.5" />
                            <span>{element}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="w-full px-5 sm:px-6 pb-5 sm:pb-6 pt-3.5 border-t border-[#00D285]/15 flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00D285] group-hover:underline">
                      Explore Service
                    </span>
                    <div
                      className={`h-8 w-8 rounded-lg flex items-center justify-center border transition-all duration-200 ${
                        isHovered
                          ? "bg-[#00D285] text-[#041510] border-[#00D285] translate-x-0.5 -translate-y-0.5"
                          : "border-[#00D285]/25 text-[#00D285]"
                      }`}
                    >
                      <ArrowUpRight size={15} />
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Animated Service Pillars Overview Strip */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
          className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-[#00D285]/15"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D285] font-semibold">
              Service Pillars &amp; Capabilities
            </span>
            <span className="font-sans text-xs text-[#A4CBB7]">
              Select any pillar to explore included deliverables on the Services tab
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {coreServiceCategories.map((cat, idx) => {
              const CatIcon = categoryIconMap[cat.id] || Globe;
              return (
                <motion.a
                  key={cat.id}
                  href={`/services#${cat.id}`}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{
                    delay: idx * 0.08,
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigateTarget(cat.id);
                  }}
                  className="group text-left rounded-xl bg-[#06211A] border border-[#00D285]/20 hover:border-[#00D285]/55 p-5 transition-colors duration-200 cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-[#092C22] border border-[#00D285]/20 text-[#00D285] flex items-center justify-center group-hover:bg-[#00D285] group-hover:text-[#041510] transition-colors">
                          <CatIcon size={16} />
                        </div>
                        <h3 className="font-display font-bold text-sm sm:text-base text-white group-hover:text-[#00D285] transition-colors">
                          {cat.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="text-[#00D285] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {cat.items.map((item) => (
                        <span
                          key={item}
                          className="text-[11px] font-sans text-[#E8F7EE]/85 bg-[#092C22] border border-[#00D285]/15 px-2.5 py-1 rounded-md"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WhatWeDoSection;
