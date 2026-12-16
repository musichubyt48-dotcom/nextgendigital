import { useState } from "react";
import { ArrowUpRight, Filter } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { projectsData } from "@/lib/studioCatalog";
import { MagneticButton } from "@/components/motion/MagneticButton";

interface WorkPageProps {
  onNavigate: (path: string) => void;
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const shouldReduceMotion = useReducedMotion();

  const categories = [
    "All",
    "E-Commerce",
    "Fitness",
    "Healthcare",
    "Hospitality",
    "Construction & Roofing",
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  const renderMarqueeSet = (isClone: boolean) => (
    <div
      className={`flex items-stretch shrink-0 gap-4 sm:gap-6 pr-4 sm:pr-6 ${
        isClone ? "hero-showcase-clone" : ""
      }`}
      aria-hidden={isClone || undefined}
    >
      {projectsData.map((project, idx) => (
        <a
          key={`${isClone ? "clone" : "primary"}-${project.id}`}
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isClone ? -1 : 0}
          aria-label={`Open ${project.title}`}
          className="group w-[82vw] max-w-[340px] sm:w-[440px] sm:max-w-none md:w-[500px] lg:w-[560px] shrink-0 aspect-[21/10] bg-[#06211A] border border-[#00D285]/20 hover:border-[#00D285]/50 rounded-xl overflow-hidden shadow-[0_14px_32px_rgba(0,0,0,0.4)] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D285]"
        >
          <img
            src={project.image}
            alt={isClone ? "" : `${project.title} — ${project.category} website preview by ZIVDEV`}
            width={560}
            height={267}
            referrerPolicy="no-referrer"
            loading={!isClone && idx < 2 ? "eager" : "lazy"}
            fetchPriority={!isClone && idx === 0 ? "high" : "auto"}
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </a>
      ))}
    </div>
  );

  return (
    <div className="w-full overflow-x-clip flex flex-col bg-[#FAF9F6]">
      {/* 1. Centered Engaging Work Hero + Left-to-Right Live Preview Marquee */}
      <section className="pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-20 bg-[#041510] text-white border-b border-[#00D285]/15 overflow-x-clip">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <div className="inline-flex items-center justify-center gap-2.5">
              <span className="h-px w-6 bg-[#00D285]" />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#00D285] font-semibold">
                LIVE CLIENT PORTFOLIO
              </span>
              <span className="h-px w-6 bg-[#00D285]" />
            </div>

            <h1 className="mt-4 sm:mt-5 text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] font-display font-extrabold uppercase tracking-tight leading-[1.04] text-white text-balance">
              OUR <span className="text-[#00D285]">WORK.</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg font-sans text-[#A4CBB7] leading-relaxed max-w-2xl mx-auto">
              Clean, fast websites built for real businesses — explore every live project we’ve
              designed and launched. Click any site below to open it live.
            </p>
          </motion.div>
        </div>

        {/* Continuous Left-to-Right Showcase Marquee (All Old + New Work Previews) */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] as const }}
          className="mt-10 sm:mt-12 lg:mt-14 w-full relative"
          aria-label="ZIVDEV client websites showcase"
        >
          {/* Edge Fade Masks */}
          <div
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-28 bg-gradient-to-r from-[#041510] to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-28 bg-gradient-to-l from-[#041510] to-transparent z-10"
            aria-hidden="true"
          />

          <div className="hero-showcase-viewport no-scrollbar py-2">
            <div className="hero-showcase-track">
              {renderMarqueeSet(false)}
              {renderMarqueeSet(true)}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. Simple Filterable Project Grid (Photo + Name + Open Project Only) */}
      <section className="py-12 sm:py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 pb-6 sm:pb-10 border-b border-[#00D285]/15">
          <span className="font-mono text-xs uppercase tracking-widest text-[#041510] font-bold">
            All Projects ({filteredProjects.length})
          </span>

          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
            <span className="text-xs font-mono font-bold uppercase text-[#041510] mr-1 hidden sm:flex items-center gap-1 shrink-0">
              <Filter size={12} className="text-[#0E744D]" />
              <span>Filter:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 sm:px-3.5 rounded-lg text-xs font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? "bg-[#00D285] text-[#041510] font-bold"
                    : "bg-white text-[#041510] border border-[#00D285]/20 hover:bg-[#00D285]/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Project Grid */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.a
              key={project.id}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 24,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: (idx % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1] as const,
              }}
              className="group rounded-2xl bg-white border border-[#00D285]/20 hover:border-[#00D285]/55 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D285]"
            >
              {/* Clean Website Preview Photo */}
              <div className="relative aspect-[21/10] bg-[#041510] overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.category} website designed and built by ZIVDEV`}
                  width={640}
                  height={305}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>

              {/* Simple Footer: Name + Open Project */}
              <div className="px-5 py-4 sm:px-6 sm:py-5 border-t border-[#00D285]/15 flex items-center justify-between gap-4 bg-white">
                <h2 className="font-display font-bold text-base sm:text-xl text-[#041510] tracking-tight group-hover:text-[#0E744D] transition-colors truncate">
                  {project.title}
                </h2>

                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#0E744D] group-hover:text-[#041510] transition-colors whitespace-nowrap shrink-0">
                  <span>Open Project</span>
                  <ArrowUpRight
                    size={15}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-[#00D285]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#0E744D] font-bold block">
              Explore Regional Solutions
            </span>
            <p className="text-xs sm:text-sm font-sans text-[#0A241D]/80">
              See industry examples and plans tailored for Siliguri, North Bengal, and Sikkim.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono font-bold shrink-0">
            <a
              href="/website-development-siliguri"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/website-development-siliguri");
              }}
              className="text-[#041510] hover:text-[#0E744D] underline underline-offset-4"
            >
              Siliguri &amp; North Bengal
            </a>
            <a
              href="/ecommerce-website-development-siliguri"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/ecommerce-website-development-siliguri");
              }}
              className="text-[#041510] hover:text-[#0E744D] underline underline-offset-4"
            >
              E-commerce in Siliguri
            </a>
            <a
              href="/website-development-sikkim"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/website-development-sikkim");
              }}
              className="text-[#041510] hover:text-[#0E744D] underline underline-offset-4"
            >
              Sikkim &amp; Gangtok
            </a>
          </div>
        </div>
      </section>

      {/* 3. Bottom CTA */}
      <section className="py-12 sm:py-20 bg-[#041510] text-[#FFFFFF] text-center border-t border-[#00D285]/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-4 sm:space-y-6">
          <h2 className="text-xl sm:text-3xl md:text-fluid-section font-display font-extrabold uppercase text-[#FFFFFF]">
            Ready to Build Yours?
          </h2>
          <p className="text-xs sm:text-base text-[#E8F7EE]/80 font-sans">
            Every business website is designed from scratch to fit your customers and goals.
          </p>
          <div className="pt-1 sm:pt-2">
            <MagneticButton
              variant="primary"
              href="/start-a-project"
              onClick={(e) => {
                e?.preventDefault();
                onNavigate("/start-a-project");
              }}
              className="!py-3.5 !px-6 sm:!py-4 sm:!px-8 text-xs sm:text-sm font-mono tracking-wider font-bold"
            >
              <span>START A PROJECT →</span>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WorkPage;
