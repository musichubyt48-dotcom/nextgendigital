import { ArrowRight, LayoutGrid, Clock, ShieldCheck, Headphones } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import infinityStoreImg from "@/assets/opt/infinity_store.webp";
import fitnessGymImg from "@/assets/opt/fitness_gym.webp";

interface HeroSectionProps {
  onStartProject?: () => void;
  onViewWork: () => void;
}

interface ShowcaseSite {
  id: string;
  title: string;
  category: string;
  image: string;
}

const showcaseSites: ShowcaseSite[] = [
  {
    id: "queen-gallery",
    title: "Queen Gallery",
    category: "E-Commerce",
    image: "/assets/opt/queen_gallery.webp",
  },
  {
    id: "gayatri-dental",
    title: "Gayatri Dental",
    category: "Healthcare",
    image: "/assets/opt/gayatri_dental.webp",
  },
  {
    id: "roofpro-dallas",
    title: "Roofpro Dallas",
    category: "Home Services",
    image: "/assets/opt/dallas_roofing.webp",
  },
  {
    id: "chetan-studio",
    title: "Chetan Studio",
    category: "Fitness",
    image: "/assets/opt/chetan_dance.webp",
  },
  {
    id: "sungava-resort",
    title: "Sungava Resort",
    category: "Hospitality",
    image: "/assets/opt/sungava.webp",
  },
  {
    id: "infinity-store",
    title: "Infinity Store",
    category: "E-Commerce",
    image: infinityStoreImg,
  },
  {
    id: "fitness-gym",
    title: "Fitness Gym",
    category: "Fitness",
    image: fitnessGymImg,
  },
];

const featureCards = [
  {
    title: "Modern Design",
    subtitle: "Clean & Professional",
    icon: LayoutGrid,
  },
  {
    title: "Fast Delivery",
    subtitle: "On Time, Always",
    icon: Clock,
  },
  {
    title: "Affordable Price",
    subtitle: "Best Value, Always",
    icon: ShieldCheck,
  },
  {
    title: "24/7 Support",
    subtitle: "We're Always Here",
    icon: Headphones,
  },
];

export function HeroSection({ onStartProject, onViewWork }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const handlePrimaryClick = () => {
    if (onStartProject) {
      onStartProject();
    } else {
      onViewWork();
    }
  };

  const renderShowcaseSet = (isClone: boolean) => (
    <div
      className={`flex items-stretch shrink-0 gap-4 sm:gap-6 pr-4 sm:pr-6 ${
        isClone ? "hero-showcase-clone" : ""
      }`}
      aria-hidden={isClone || undefined}
    >
      {showcaseSites.map((site, idx) =>
        isClone ? (
          <div
            key={`clone-${site.id}`}
            onClick={onViewWork}
            className="group w-[82vw] max-w-[340px] sm:w-[440px] sm:max-w-none md:w-[500px] lg:w-[560px] shrink-0 aspect-[21/10] bg-[#041510] border border-[#00D285]/20 hover:border-[#00D285]/45 rounded-xl overflow-hidden shadow-[0_14px_32px_rgba(0,0,0,0.4)] transition-colors duration-200 cursor-pointer"
          >
            <img
              src={site.image}
              alt=""
              width={560}
              height={267}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
            />
          </div>
        ) : (
          <a
            key={`primary-${site.id}`}
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              onViewWork();
            }}
            aria-label={`View ${site.title} website showcase`}
            className="group w-[82vw] max-w-[340px] sm:w-[440px] sm:max-w-none md:w-[500px] lg:w-[560px] shrink-0 aspect-[21/10] bg-[#041510] border border-[#00D285]/20 hover:border-[#00D285]/45 rounded-xl overflow-hidden shadow-[0_14px_32px_rgba(0,0,0,0.4)] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D285]"
          >
            <img
              src={site.image}
              alt={`${site.title} — ${site.category} website designed and built by ZIVDEV`}
              width={560}
              height={267}
              referrerPolicy="no-referrer"
              loading={idx < 2 ? "eager" : "lazy"}
              fetchPriority={idx === 0 ? "high" : "auto"}
              decoding="async"
              className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
            />
          </a>
        ),
      )}
    </div>
  );

  return (
    <section className="relative flex flex-col pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-12 lg:pb-14 overflow-x-clip bg-[#041510] text-white selection:bg-[#00D285] selection:text-[#041510]">
      {/* 1. Centered Headline, Supporting Copy & Action Buttons */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
        >
          {/* Editorial Eyebrow */}
          <div className="inline-flex items-center justify-center gap-2.5">
            <span className="h-px w-6 bg-[#00D285]" />
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#00D285] font-semibold">
              YOUR GROWTH PARTNER
            </span>
            <span className="h-px w-6 bg-[#00D285]" />
          </div>

          {/* Primary Headline */}
          <h1 className="mt-4 sm:mt-5 text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] font-display font-extrabold uppercase tracking-tight leading-[1.04] text-white text-balance">
            BUILT AROUND <span className="text-[#00D285]">YOUR BUSINESS.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg font-sans text-[#A4CBB7] leading-relaxed max-w-2xl mx-auto font-normal">
            We create fast, modern and high-performing websites, custom web applications and digital
            solutions to help your business grow. Simple process, clear communication and real
            support — always.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={onStartProject ? "/start-a-project" : "/work"}
              onClick={(e) => {
                e.preventDefault();
                handlePrimaryClick();
              }}
              className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-lg font-mono text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#00D285] text-[#041510] hover:bg-[#00e599] transition-colors duration-200 cursor-pointer select-none whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Get Started</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                onViewWork();
              }}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-lg font-mono text-xs sm:text-sm font-medium uppercase tracking-wider bg-[#06211A] hover:bg-[#092C22] text-[#E8F7EE] border border-[#00D285]/25 hover:border-[#00D285]/50 hover:text-white transition-colors duration-200 cursor-pointer select-none whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D285]"
            >
              <span>View Our Work</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* 2. Continuous Left-to-Right Website Showcase */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] as const }}
        className="mt-10 sm:mt-12 lg:mt-14 w-full relative"
        aria-label="Recent ZIVDEV client websites"
      >
        {/* Subtle Edge Fade Masks */}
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
            {renderShowcaseSet(false)}
            {renderShowcaseSet(true)}
          </div>
        </div>
      </motion.div>

      {/* 3. Unified Four-Feature Highlight Strip */}
      <div className="mt-8 sm:mt-10 lg:mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] as const }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#00D285]/16 border border-[#00D285]/20 rounded-xl overflow-hidden"
        >
          {featureCards.map((card) => {
            const IconComp = card.icon;
            return (
              <div
                key={card.title}
                className="bg-[#06211A] px-4 py-4 sm:px-6 sm:py-5 flex items-start sm:items-center gap-3 sm:gap-3.5 transition-colors duration-200 hover:bg-[#082920]"
              >
                <IconComp
                  className="w-5 h-5 text-[#00D285] shrink-0 mt-0.5 sm:mt-0"
                  strokeWidth={1.75}
                />
                <div className="min-w-0">
                  <div className="font-display font-bold text-xs sm:text-sm text-white tracking-tight leading-snug">
                    {card.title}
                  </div>
                  <div className="font-sans text-[11px] sm:text-xs text-[#95BEAA] leading-snug mt-0.5">
                    {card.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
