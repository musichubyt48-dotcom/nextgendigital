import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  MessageSquare,
  LayoutTemplate,
  Palette,
  Wrench,
  MapPin,
  Eye,
  Rocket,
  ArrowDown,
} from "lucide-react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";

interface LifecyclePhase {
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  points: string[];
  icon: typeof MessageSquare;
}

const lifecyclePhases: LifecyclePhase[] = [
  {
    num: "01",
    title: "Understanding Your Business",
    subtitle: "First Discussion",
    desc: "We listen to your goals, understand what your business offers, and decide together what pages and features will help customers reach you easily.",
    points: [
      "Discuss your business & customer goals",
      "Choose the right website package or scope",
      "Confirm clear timeline & steps",
    ],
    icon: MessageSquare,
  },
  {
    num: "02",
    title: "Planning Your Website Flow",
    subtitle: "Page Structure",
    desc: "We organize every section clearly — from your services and work showcase to enquiry buttons — so visitors understand your business right away.",
    points: [
      "Clear page-by-page layout plan",
      "Easy navigation for mobile & desktop",
      "Focused WhatsApp & contact placement",
    ],
    icon: LayoutTemplate,
  },
  {
    num: "03",
    title: "Designing Your Look & Feel",
    subtitle: "Visual Style",
    desc: "We craft a clean, modern design matched to your brand colors, photos, and business personality so customers trust your brand immediately.",
    points: [
      "Clean, brand-matched color & typography",
      "Layout tailored for phones and laptops",
      "Clear readable sections without clutter",
    ],
    icon: Palette,
  },
  {
    num: "04",
    title: "Building Pages & Features",
    subtitle: "Putting It Together",
    desc: "We bring your pages, service details, photos, contact forms, and WhatsApp enquiry buttons together into a fast, working website.",
    points: [
      "All agreed pages & sections built cleanly",
      "Working WhatsApp & enquiry routing",
      "Booking or store features (as per plan)",
    ],
    icon: Wrench,
  },
  {
    num: "05",
    title: "Connecting Digital Presence",
    subtitle: "Google Profile & Links",
    desc: "We set up clean page titles and business details and, where included in your package, connect your Google Business Profile and digital review QR link.",
    points: [
      "Clean titles & business information setup",
      "Google Business Profile optimization (if included)",
      "Digital review link & QR ready (if included)",
    ],
    icon: MapPin,
  },
  {
    num: "06",
    title: "Review & Final Check",
    subtitle: "Your Feedback",
    desc: "You preview the complete website on your phone and computer, share any changes you want, and we check every link and button before launch.",
    points: [
      "Preview link shared for your review",
      "Text, photo, and layout refinements",
      "Full check across mobile and desktop",
    ],
    icon: Eye,
  },
  {
    num: "07",
    title: "Launch & Handover",
    subtitle: "Going Live",
    desc: "We connect your domain and hosting, take your website live for customers, and guide you on how everything works with ongoing support options.",
    points: [
      "Domain & hosting connected cleanly",
      "Website live for your customers",
      "Simple walkthrough & support guidance",
    ],
    icon: Rocket,
  },
];

interface PhaseCardProps {
  phase: LifecyclePhase;
  index: number;
  isActive: boolean;
  onBecomeActive: (index: number) => void;
  shouldReduceMotion: boolean | null;
}

function LifecyclePhaseCard({
  phase,
  index,
  isActive,
  onBecomeActive,
  shouldReduceMotion,
}: PhaseCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isCenteredInView = useInView(cardRef, {
    margin: "-38% 0px -42% 0px",
  });

  useEffect(() => {
    if (isCenteredInView) {
      onBecomeActive(index);
    }
  }, [isCenteredInView, index, onBecomeActive]);

  const IconComponent = phase.icon;

  return (
    <motion.div
      id={`lifecycle-phase-${phase.num}`}
      ref={cardRef}
      initial={{
        opacity: 0,
        y: shouldReduceMotion ? 0 : 34,
        scale: shouldReduceMotion ? 1 : 0.96,
      }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as const,
      }}
      className="relative pl-10 sm:pl-14 scroll-mt-28"
    >
      {/* Timeline Node Indicator */}
      <motion.div
        animate={{
          scale: isActive ? 1.12 : 1,
          backgroundColor: isActive ? "#00D285" : "#FAF9F6",
          borderColor: isActive ? "#00D285" : "rgba(14, 116, 77, 0.35)",
          color: isActive ? "#041510" : "#0E744D",
        }}
        transition={{ duration: 0.28 }}
        className="absolute left-0 top-6 h-7 w-7 sm:h-9 sm:w-9 rounded-lg border-2 flex items-center justify-center font-mono text-[11px] sm:text-xs font-bold z-10 shadow-xs"
      >
        {phase.num}
      </motion.div>

      {/* Phase Card */}
      <motion.div
        animate={{
          y: isActive && !shouldReduceMotion ? -2 : 0,
        }}
        transition={{ duration: 0.28 }}
        className={`rounded-2xl p-5 sm:p-7 border transition-colors duration-300 ${
          isActive
            ? "bg-[#06211A] text-white border-[#00D285] shadow-[0_14px_34px_rgba(4,21,16,0.16)]"
            : "bg-white text-[#041510] border-[#00D285]/20 shadow-xs hover:border-[#00D285]/45"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span
                className={`font-mono text-[11px] uppercase tracking-wider font-bold ${
                  isActive ? "text-[#00D285]" : "text-[#0E744D]"
                }`}
              >
                Phase {phase.num} · {phase.subtitle}
              </span>
            </div>
            <h3
              className={`font-display font-bold text-lg sm:text-2xl tracking-tight ${
                isActive ? "text-white" : "text-[#041510]"
              }`}
            >
              {phase.title}
            </h3>
          </div>

          <div
            className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
              isActive
                ? "bg-[#00D285] text-[#041510]"
                : "bg-[#00D285]/12 text-[#0E744D] border border-[#00D285]/20"
            }`}
          >
            <IconComponent size={19} strokeWidth={1.85} />
          </div>
        </div>

        <p
          className={`mt-3 text-xs sm:text-sm md:text-base font-sans leading-relaxed ${
            isActive ? "text-[#A4CBB7]" : "text-[#0A241D]/80"
          }`}
        >
          {phase.desc}
        </p>

        <div
          className={`mt-4 pt-4 border-t grid grid-cols-1 sm:grid-cols-3 gap-2.5 ${
            isActive ? "border-[#00D285]/20" : "border-[#00D285]/12"
          }`}
        >
          {phase.points.map((point) => (
            <div
              key={point}
              className={`flex items-start gap-2 text-xs font-sans leading-snug ${
                isActive ? "text-[#E8F7EE]/90" : "text-[#0A241D]/80"
              }`}
            >
              <CheckCircle2
                size={14}
                className={`shrink-0 mt-0.5 ${isActive ? "text-[#00D285]" : "text-[#0E744D]"}`}
              />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function HowWeWorkSection() {
  const [activePhase, setActivePhase] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const scrollToPhase = (idx: number) => {
    setActivePhase(idx);
    const num = lifecyclePhases[idx].num;
    const el = document.getElementById(`lifecycle-phase-${num}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const scrollToPricing = () => {
    const pricingEl = document.getElementById("pricing");
    if (pricingEl) {
      pricingEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const current = lifecyclePhases[activePhase];
  const progressPct = Math.round(((activePhase + 1) / lifecyclePhases.length) * 100);

  return (
    <section
      id="how-we-work"
      className="py-14 sm:py-20 md:py-28 bg-[#F8FAF9] border-t border-[#00D285]/15 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Left Progress Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
              className="space-y-3 sm:space-y-4"
            >
              <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#0E744D] font-semibold">
                <motion.span
                  initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="h-px w-6 bg-[#00D285] origin-left"
                />
                <span>05 / Development Lifecycle</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-fluid-section font-display font-bold uppercase text-[#041510] tracking-tight leading-tight">
                From Idea{" "}
                <span className="underline decoration-[#00D285] decoration-4 underline-offset-8">
                  To Launch.
                </span>
              </h2>

              <p className="text-xs sm:text-sm md:text-base font-sans text-[#0A241D]/80 leading-relaxed">
                How we bring your website from your initial idea to a live launch — step by step, in
                simple stages as you scroll.
              </p>
            </motion.div>

            {/* Live Phase Status Card */}
            <div className="rounded-2xl bg-white border border-[#00D285]/22 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0E744D]">
                  Active Stage
                </span>
                <span className="font-mono text-xs font-bold text-[#041510] bg-[#00D285]/15 px-2.5 py-1 rounded-md tabular-nums">
                  {current.num} / 07
                </span>
              </div>

              <div>
                <div className="font-display font-bold text-lg text-[#041510]">{current.title}</div>
                <div className="text-xs font-sans text-[#0A241D]/70 mt-0.5">{current.subtitle}</div>
              </div>

              {/* Animated Progress Bar */}
              <div className="w-full h-1.5 bg-[#00D285]/15 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#00D285]"
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
                />
              </div>

              {/* Quick Step Selector (01–07) */}
              <div className="grid grid-cols-7 gap-1 sm:gap-1.5 pt-1">
                {lifecyclePhases.map((phase, idx) => {
                  const isSelected = activePhase === idx;
                  const isPassed = idx < activePhase;
                  return (
                    <button
                      key={phase.num}
                      type="button"
                      onClick={() => scrollToPhase(idx)}
                      aria-label={`Jump to Phase ${phase.num}: ${phase.title}`}
                      className={`py-1.5 sm:py-2 rounded-lg font-mono text-[10px] sm:text-xs font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#041510] text-[#00D285] border border-[#00D285]"
                          : isPassed
                            ? "bg-[#00D285]/20 text-[#041510] border border-[#00D285]/35"
                            : "bg-[#F4FAF6] text-[#0A241D]/60 border border-[#00D285]/15 hover:border-[#00D285]/40"
                      }`}
                    >
                      {phase.num}
                    </button>
                  );
                })}
              </div>

              {/* After Phase 07 -> Proceed to Packages & Pricing */}
              <div className="pt-3 border-t border-[#00D285]/15 flex items-center justify-between gap-3">
                <span className="text-[11px] font-mono text-[#0A241D]/70">
                  {activePhase === lifecyclePhases.length - 1
                    ? "Ready to choose a package?"
                    : "Scroll down to follow Phases 01–07"}
                </span>

                <button
                  type="button"
                  onClick={scrollToPricing}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#0E744D] hover:text-[#041510] transition-colors cursor-pointer shrink-0"
                >
                  <span>See Pricing</span>
                  <ArrowDown size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Scroll-Revealed 7-Phase Timeline */}
          <div ref={timelineRef} className="lg:col-span-7 relative">
            {/* Background Vertical Track */}
            <div
              className="absolute left-[13px] sm:left-[17px] top-8 bottom-8 w-[2px] bg-[#00D285]/20"
              aria-hidden="true"
            />
            {/* Scroll-Driven Animated Emerald Fill */}
            {!shouldReduceMotion && (
              <motion.div
                style={{ scaleY: smoothProgress }}
                className="absolute left-[13px] sm:left-[17px] top-8 bottom-8 w-[2px] bg-[#00D285] origin-top"
                aria-hidden="true"
              />
            )}

            <div className="space-y-5 sm:space-y-7">
              {lifecyclePhases.map((phase, idx) => (
                <LifecyclePhaseCard
                  key={phase.num}
                  phase={phase}
                  index={idx}
                  isActive={activePhase === idx}
                  onBecomeActive={setActivePhase}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowWeWorkSection;
