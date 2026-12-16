import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  Globe,
  Cpu,
  TrendingUp,
  Search,
  LayoutList,
  Palette,
  Code2,
  Rocket,
  LifeBuoy,
  Target,
  Sparkles,
  Wrench,
  MessageSquare,
  ArrowUpRight,
  ArrowRight,
  Instagram,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  type MotionValue,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { projectsData } from "@/lib/studioCatalog";
import founderImg from "@/assets/opt/founder_ashutosh.webp";

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const whatWeDoItems = [
  {
    num: "01",
    title: "Websites That Represent Your Business",
    desc: "We create modern, responsive and easy-to-use websites that help businesses present their services, connect with customers and build trust online.",
    icon: Globe,
  },
  {
    num: "02",
    title: "Digital Solutions That Make Work Easier",
    desc: "We develop custom software and systems designed around the way your business operates, helping simplify tasks and manage everyday activities.",
    icon: Cpu,
  },
  {
    num: "03",
    title: "A Better Online Presence",
    desc: "We help businesses improve their visibility through Google Business Profile setup, optimization and other digital presence services.",
    icon: TrendingUp,
  },
];

const approachSteps = [
  {
    num: "01",
    title: "Understand",
    desc: "We start by understanding your business, your goals and what you actually need.",
    icon: Search,
  },
  {
    num: "02",
    title: "Plan",
    desc: "We organize the pages, features and structure before development begins.",
    icon: LayoutList,
  },
  {
    num: "03",
    title: "Design",
    desc: "We create a clean and professional design that fits your brand and your customers.",
    icon: Palette,
  },
  {
    num: "04",
    title: "Build",
    desc: "We develop your website or system with attention to performance, usability and functionality.",
    icon: Code2,
  },
  {
    num: "05",
    title: "Launch",
    desc: "We test the final work, connect everything required and make it ready to go live.",
    icon: Rocket,
  },
  {
    num: "06",
    title: "Support",
    desc: "We help with the agreed post-launch support and maintenance requirements.",
    icon: LifeBuoy,
  },
];

const compactGrowPoints = [
  {
    num: "04",
    title: "Clear Communication",
    metric: "Direct",
    desc: "We keep the process straightforward, explain the work, and keep you informed throughout.",
    icon: MessageSquare,
  },
  {
    num: "05",
    title: "Solutions That Can Grow",
    metric: "Scalable",
    desc: "We build with future improvements and your changing business needs in mind.",
    icon: ArrowUpRight,
  },
];

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}

function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = "",
}: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: shouldReduceMotion ? 0 : x,
        y: shouldReduceMotion ? 0 : y,
      }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.25, 0.1, 0.25, 1] as const,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
  shouldReduceMotion: boolean | null;
}

function ScrollChar({ char, progress, range, shouldReduceMotion }: ScrollCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const displayChar = char === " " ? "\u00A0" : char;

  if (shouldReduceMotion) {
    return <span>{displayChar}</span>;
  }

  return (
    <motion.span style={{ opacity }} className="inline-block text-[#E8F7EE]">
      {displayChar}
    </motion.span>
  );
}

const ABOUT_HERO_PARAGRAPH =
  "ZivDev focuses on clean web design, custom software, and digital systems. We genuinely enjoy partnering with businesses that aim to stand out and present their strongest online image. Let's build something incredible together!";

interface ApproachStepCardProps {
  step: (typeof approachSteps)[number];
  index: number;
  isActive: boolean;
  onBecomeActive: (idx: number) => void;
  shouldReduceMotion: boolean | null;
}

function ApproachStepCard({
  step,
  index,
  isActive,
  onBecomeActive,
  shouldReduceMotion,
}: ApproachStepCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inCenter = useInView(ref, { margin: "-38% 0px -42% 0px" });

  useEffect(() => {
    if (inCenter) {
      onBecomeActive(index);
    }
  }, [inCenter, index, onBecomeActive]);

  const IconComp = step.icon;

  return (
    <motion.div
      id={`about-approach-${step.num}`}
      ref={ref}
      initial={{
        opacity: 0,
        y: shouldReduceMotion ? 0 : 28,
        scale: shouldReduceMotion ? 1 : 0.97,
      }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] as const }}
      className="relative pl-10 sm:pl-14 scroll-mt-28"
    >
      <motion.div
        animate={{
          scale: isActive ? 1.1 : 1,
          backgroundColor: isActive ? "#00D285" : "#FAF9F6",
          borderColor: isActive ? "#00D285" : "rgba(14, 116, 77, 0.35)",
          color: isActive ? "#041510" : "#0E744D",
        }}
        transition={{ duration: 0.26 }}
        className="absolute left-0 top-5 h-7 w-7 sm:h-9 sm:w-9 rounded-lg border-2 flex items-center justify-center font-mono text-[11px] sm:text-xs font-bold z-10 shadow-xs"
      >
        {step.num}
      </motion.div>

      <motion.div
        animate={{ y: isActive && !shouldReduceMotion ? -2 : 0 }}
        transition={{ duration: 0.26 }}
        className={`rounded-2xl p-5 sm:p-6 border transition-colors duration-300 ${
          isActive
            ? "bg-[#06211A] text-white border-[#00D285] shadow-[0_14px_34px_rgba(4,21,16,0.16)]"
            : "bg-white text-[#041510] border-[#00D285]/20 shadow-xs hover:border-[#00D285]/45"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span
              className={`font-mono text-[11px] uppercase tracking-wider font-bold block ${
                isActive ? "text-[#00D285]" : "text-[#0E744D]"
              }`}
            >
              {step.num} — {step.title}
            </span>
            <h3
              className={`font-display font-bold text-lg sm:text-xl tracking-tight ${
                isActive ? "text-white" : "text-[#041510]"
              }`}
            >
              {step.title}
            </h3>
          </div>

          <div
            className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
              isActive
                ? "bg-[#00D285] text-[#041510]"
                : "bg-[#00D285]/12 text-[#0E744D] border border-[#00D285]/20"
            }`}
          >
            <IconComp size={18} strokeWidth={1.85} />
          </div>
        </div>

        <p
          className={`mt-2.5 text-xs sm:text-sm md:text-base font-sans leading-relaxed ${
            isActive ? "text-[#A4CBB7]" : "text-[#0A241D]/80"
          }`}
        >
          {step.desc}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [activeApproach, setActiveApproach] = useState(0);
  const [activeCompactIdx, setActiveCompactIdx] = useState(0);
  const [isCompactHovered, setIsCompactHovered] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || isCompactHovered) return;
    const timer = window.setInterval(() => {
      setActiveCompactIdx((prev) => (prev + 1) % compactGrowPoints.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isCompactHovered]);

  const { scrollYProgress: paragraphProgress } = useScroll({
    target: paragraphRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 68%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const jumpToStep = (idx: number) => {
    setActiveApproach(idx);
    const num = approachSteps[idx].num;
    const el = document.getElementById(`about-approach-${num}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const words = ABOUT_HERO_PARAGRAPH.split(" ");
  const totalChars = ABOUT_HERO_PARAGRAPH.length;
  let runningCharIdx = 0;

  return (
    <div className="w-full overflow-x-clip flex flex-col bg-[#FAF9F6]">
      {/* 1. Centered Full-Height Dark Emerald About Hero with 3D Corner Objects & Scroll Character Reveal */}
      <section
        className="min-h-[88vh] sm:min-h-screen px-4 sm:px-8 md:px-10 pt-28 pb-16 sm:py-24 sm:pt-32 bg-[#041510] text-white border-b border-[#00D285]/15 relative overflow-hidden flex flex-col items-center justify-center"
        style={{ fontFamily: "'Kanit', var(--font-sans)" }}
      >
        {/* Ambient ZivDev Emerald Backdrop Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(0, 210, 133, 0.14) 0%, rgba(6, 33, 26, 0.45) 42%, rgba(4, 21, 16, 0.96) 78%)",
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={
            shouldReduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.14, 0.22, 0.14] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[480px] h-[320px] sm:h-[480px] rounded-full bg-[#00D285] blur-[150px] sm:blur-[170px]"
        />

        {/* Top-Left 3D Moon Icon */}
        <FadeIn
          delay={0.1}
          x={-80}
          y={0}
          duration={0.9}
          className="pointer-events-none select-none absolute top-[12%] sm:top-[5%] left-[2%] md:left-[4%] z-0"
        >
          <motion.img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-[74px] sm:w-[140px] md:w-[180px] lg:w-[210px] h-auto object-contain opacity-65 sm:opacity-90 drop-shadow-[0_18px_38px_rgba(0,210,133,0.22)]"
          />
        </FadeIn>

        {/* Bottom-Left 3D Object */}
        <FadeIn
          delay={0.25}
          x={-80}
          y={0}
          duration={0.9}
          className="pointer-events-none select-none absolute bottom-[6%] left-[2%] sm:left-[6%] md:left-[10%] z-0"
        >
          <motion.img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            animate={shouldReduceMotion ? undefined : { y: [0, 9, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="w-[68px] sm:w-[125px] md:w-[160px] lg:w-[180px] h-auto object-contain opacity-65 sm:opacity-90 drop-shadow-[0_18px_38px_rgba(0,210,133,0.2)]"
          />
        </FadeIn>

        {/* Top-Right 3D Lego Icon */}
        <FadeIn
          delay={0.15}
          x={80}
          y={0}
          duration={0.9}
          className="pointer-events-none select-none absolute top-[12%] sm:top-[5%] right-[2%] md:right-[4%] z-0"
        >
          <motion.img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            animate={shouldReduceMotion ? undefined : { y: [0, -9, 0] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            className="w-[74px] sm:w-[140px] md:w-[180px] lg:w-[210px] h-auto object-contain opacity-65 sm:opacity-90 drop-shadow-[0_18px_38px_rgba(0,210,133,0.22)]"
          />
        </FadeIn>

        {/* Bottom-Right 3D Group */}
        <FadeIn
          delay={0.3}
          x={80}
          y={0}
          duration={0.9}
          className="pointer-events-none select-none absolute bottom-[6%] right-[2%] sm:right-[6%] md:right-[10%] z-0"
        >
          <motion.img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            animate={shouldReduceMotion ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 6.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="w-[82px] sm:w-[145px] md:w-[185px] lg:w-[220px] h-auto object-contain opacity-65 sm:opacity-90 drop-shadow-[0_18px_38px_rgba(0,210,133,0.22)]"
          />
        </FadeIn>

        {/* Centered Editorial Content Stack */}
        <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center gap-10 sm:gap-16 md:gap-20">
          <div className="flex flex-col items-center text-center gap-6 sm:gap-12 md:gap-14">
            <FadeIn delay={0} y={40}>
              <h1
                className="hero-heading font-black uppercase leading-none tracking-tight text-center select-none"
                style={{ fontSize: "clamp(2.35rem, 11vw, 150px)" }}
              >
                About ZivDev
              </h1>
            </FadeIn>

            <p
              ref={paragraphRef}
              className="text-[#E8F7EE] font-medium text-center leading-relaxed max-w-[540px] px-2 sm:px-0"
              style={{ fontSize: "clamp(0.95rem, 2vw, 1.3rem)" }}
            >
              <span className="sr-only">{ABOUT_HERO_PARAGRAPH}</span>
              <span aria-hidden="true">
                {words.map((word, wIdx) => {
                  const chars = word.split("");
                  const wordEl = (
                    <span key={`w-${wIdx}`} className="inline-block whitespace-nowrap">
                      {chars.map((char, cIdx) => {
                        const charPos = runningCharIdx;
                        runningCharIdx += 1;
                        const start = charPos / totalChars;
                        const end = Math.min(1, (charPos + 1) / totalChars);
                        return (
                          <ScrollChar
                            key={`c-${wIdx}-${cIdx}`}
                            char={char}
                            progress={paragraphProgress}
                            range={[start, end]}
                            shouldReduceMotion={shouldReduceMotion}
                          />
                        );
                      })}
                    </span>
                  );

                  let spaceEl = null;
                  if (wIdx < words.length - 1) {
                    const spacePos = runningCharIdx;
                    runningCharIdx += 1;
                    const start = spacePos / totalChars;
                    const end = Math.min(1, (spacePos + 1) / totalChars);
                    spaceEl = (
                      <ScrollChar
                        key={`s-${wIdx}`}
                        char=" "
                        progress={paragraphProgress}
                        range={[start, end]}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    );
                  }

                  return (
                    <span key={`wg-${wIdx}`} className="inline">
                      {wordEl}
                      {spaceEl}
                    </span>
                  );
                })}
              </span>
            </p>
          </div>

          <FadeIn delay={0.2} y={24}>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contact");
              }}
              className="inline-block rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              style={{
                background:
                  "linear-gradient(123deg, #041510 7%, #0B5D3E 40%, #00D285 78%, #0E744D 100%)",
                boxShadow:
                  "0px 4px 16px rgba(0, 210, 133, 0.28), 4px 4px 12px rgba(0, 210, 133, 0.45) inset",
                outline: "2px solid #FFFFFF",
                outlineOffset: "-3px",
              }}
            >
              Contact Us
            </a>
          </FadeIn>
        </div>
      </section>

      {/* 2. What We Do */}
      <section className="py-14 sm:py-20 md:py-28 bg-[#FAF9F6] border-b border-[#00D285]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
            className="max-w-2xl space-y-3 pb-8 sm:pb-12 border-b border-[#00D285]/15"
          >
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#0E744D] font-semibold">
              <span className="h-px w-6 bg-[#00D285]" />
              <span>What We Do</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-fluid-section font-display font-bold uppercase text-[#041510] tracking-tight leading-tight">
              Practical Digital{" "}
              <span className="underline decoration-[#00D285] decoration-4 underline-offset-8">
                Work.
              </span>
            </h2>
          </motion.div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {whatWeDoItems.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.num}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 28,
                    scale: shouldReduceMotion ? 1 : 0.97,
                  }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.09,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                  className="group rounded-2xl bg-white border border-[#00D285]/20 hover:border-[#00D285]/55 p-6 sm:p-8 shadow-xs hover:shadow-md transition-colors duration-200 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#0E744D] tracking-widest">
                        {item.num}
                      </span>
                      <div className="h-10 w-10 rounded-xl bg-[#00D285]/12 border border-[#00D285]/25 text-[#0E744D] group-hover:bg-[#00D285] group-hover:text-[#041510] transition-colors flex items-center justify-center">
                        <IconComp size={19} strokeWidth={1.85} />
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#041510] tracking-tight leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#0A241D]/80 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#00D285]/12">
                    <a
                      href="/services"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("/services");
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#0E744D] group-hover:text-[#041510] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Explore Services</span>
                      <ArrowRight
                        size={13}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 pt-7 border-t border-[#00D285]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm font-sans text-[#0A241D]/80">
              Serving businesses across Siliguri, North Bengal, Darjeeling, Kalimpong, Gangtok,
              Namchi, Jorethang &amp; Sikkim.
            </p>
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
                E-commerce Siliguri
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
        </div>
      </section>

      {/* 3. Our Approach (Scroll-Linked Sequential Timeline) */}
      <section
        id="about-approach-section"
        className="py-14 sm:py-20 md:py-28 bg-[#F8FAF9] border-b border-[#00D285]/15 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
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
                  <span>Our Approach</span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold uppercase text-[#041510] tracking-tight leading-tight text-balance">
                  Simple Process. Thoughtful Work.{" "}
                  <span className="underline decoration-[#00D285] decoration-4 underline-offset-8">
                    Reliable Results.
                  </span>
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="rounded-2xl bg-white border border-[#00D285]/22 p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0E744D]">
                    Current Stage
                  </span>
                  <span className="font-mono text-xs font-bold text-[#041510] bg-[#00D285]/15 px-2.5 py-1 rounded-md tabular-nums">
                    {approachSteps[activeApproach].num} / 06
                  </span>
                </div>

                <div className="font-display font-bold text-lg text-[#041510]">
                  {approachSteps[activeApproach].num} — {approachSteps[activeApproach].title}
                </div>

                <div className="w-full h-1.5 bg-[#00D285]/15 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#00D285]"
                    animate={{
                      width: `${Math.round(((activeApproach + 1) / approachSteps.length) * 100)}%`,
                    }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
                  />
                </div>

                <div className="grid grid-cols-6 gap-1 sm:gap-1.5 pt-1">
                  {approachSteps.map((step, idx) => {
                    const isSelected = activeApproach === idx;
                    const isPassed = idx < activeApproach;
                    return (
                      <button
                        key={step.num}
                        type="button"
                        onClick={() => jumpToStep(idx)}
                        aria-label={`Jump to ${step.num} ${step.title}`}
                        className={`py-1.5 sm:py-2 rounded-lg font-mono text-[10px] sm:text-xs font-bold transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#041510] text-[#00D285] border border-[#00D285]"
                            : isPassed
                              ? "bg-[#00D285]/20 text-[#041510] border border-[#00D285]/35"
                              : "bg-[#F4FAF6] text-[#0A241D]/60 border border-[#00D285]/15 hover:border-[#00D285]/40"
                        }`}
                      >
                        {step.num}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            <div ref={timelineRef} className="lg:col-span-7 relative">
              <div
                className="absolute left-[13px] sm:left-[17px] top-8 bottom-8 w-[2px] bg-[#00D285]/20"
                aria-hidden="true"
              />
              {!shouldReduceMotion && (
                <motion.div
                  style={{ scaleY: smoothProgress }}
                  className="absolute left-[13px] sm:left-[17px] top-8 bottom-8 w-[2px] bg-[#00D285] origin-top"
                  aria-hidden="true"
                />
              )}

              <div className="space-y-4 sm:space-y-6">
                {approachSteps.map((step, idx) => (
                  <ApproachStepCard
                    key={step.num}
                    step={step}
                    index={idx}
                    isActive={activeApproach === idx}
                    onBecomeActive={setActiveApproach}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. What Makes ZivDev Different? (Exact 3-Column 4-Card Bento Grid in ZivDev Colors & Animations) */}
      <section className="py-14 sm:py-20 md:py-28 bg-[#041510] text-white border-b border-[#00D285]/15 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
            className="max-w-2xl space-y-3 pb-8 sm:pb-12 border-b border-[#00D285]/15"
          >
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#00D285] font-semibold">
              <motion.span
                initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="h-px w-6 bg-[#00D285] origin-left"
              />
              <span>Why ZivDev</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-fluid-section font-display font-bold uppercase text-white tracking-tight leading-tight">
              What Makes ZivDev{" "}
              <span className="text-[#00D285] underline decoration-[#00D285] decoration-4 underline-offset-8">
                Different?
              </span>
            </h2>
          </motion.div>

          {/* Asymmetric 3-Column Bento Grid matching reference composition */}
          <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {/* Column 1: Photo Canvas Card + Top Wordmark/Icon + Floating Rounded White Card */}
            <motion.div
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 28,
                scale: shouldReduceMotion ? 1 : 0.97,
              }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
              className="group relative rounded-3xl overflow-hidden bg-[#06211A] border border-[#00D285]/30 p-3.5 sm:p-4 flex flex-col justify-between min-h-[340px] lg:min-h-[370px] shadow-[0_20px_48px_rgba(0,0,0,0.45)]"
            >
              {/* Crisp Studio Portrait Backdrop with Emerald Atmospheric Tint */}
              <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                <img
                  src={founderImg}
                  alt=""
                  width={480}
                  height={560}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(4,21,16,0.55) 0%, rgba(6,33,26,0.22) 45%, rgba(4,21,16,0.92) 100%)",
                  }}
                />
              </div>

              {/* Top Overlay Header: Brand Mark Left + Floating White Icon Tile Right */}
              <div className="relative z-10 flex items-center justify-between px-1.5 pt-1">
                <div className="inline-flex items-center gap-2 font-display font-extrabold tracking-tight text-white text-base sm:text-lg drop-shadow-xs">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00D285]" />
                  <span>ZIVDEV</span>
                </div>

                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { rotate: 8, scale: 1.06 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className="h-9 w-9 rounded-xl bg-white text-[#041510] shadow-md flex items-center justify-center"
                >
                  <Target size={17} strokeWidth={2.2} />
                </motion.div>
              </div>

              {/* Floating Rounded White Panel Anchored at Bottom */}
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] as const }}
                className="relative z-10 mt-28 sm:mt-32 rounded-2xl bg-white p-5 sm:p-6 text-[#041510] shadow-[0_14px_32px_rgba(4,21,16,0.32)] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0E744D]">
                    01 · Why ZivDev
                  </span>
                  <Sparkles size={14} className="text-[#0E744D]" />
                </div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#041510] leading-tight">
                  Tailored Scope
                </div>
                <h3 className="font-display font-bold text-sm sm:text-base text-[#041510]">
                  Built Around Your Business
                </h3>
                <p className="text-xs sm:text-[13px] font-sans text-[#0A241D]/75 leading-relaxed">
                  We don&apos;t believe every business needs the same solution. We understand your
                  requirements before recommending what to build.
                </p>
              </motion.div>
            </motion.div>

            {/* Column 2: Clean Light Card (#FAF9F6) with Point Headline, Overlapping Project Thumbs & Copy */}
            <motion.div
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 28,
                scale: shouldReduceMotion ? 1 : 0.97,
              }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
              className="group rounded-3xl bg-[#FAF9F6] text-[#041510] border border-[#00D285]/25 p-6 sm:p-7 flex flex-col justify-between min-h-[340px] lg:min-h-[370px] shadow-[0_20px_48px_rgba(0,0,0,0.34)]"
            >
              <div className="space-y-1.5">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0E744D] block">
                  02 · Clean &amp; Modern Design
                </span>
                <div className="font-display font-extrabold text-3xl sm:text-[2.6rem] tracking-tight text-[#041510] leading-[1.06] pt-1">
                  100% Custom
                </div>
              </div>

              {/* Overlapping Circular Project Previews Strip (Staggered Animated) */}
              <div className="py-5">
                <div className="flex items-center -space-x-3">
                  {projectsData.slice(0, 4).map((proj, pIdx) => (
                    <motion.a
                      key={proj.id}
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={proj.title}
                      initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      whileHover={
                        shouldReduceMotion ? undefined : { y: -5, scale: 1.12, zIndex: 20 }
                      }
                      transition={{
                        delay: 0.22 + pIdx * 0.06,
                        type: "spring",
                        stiffness: 320,
                        damping: 20,
                      }}
                      className="relative h-11 w-11 sm:h-12 sm:w-12 rounded-full ring-2 ring-[#FAF9F6] overflow-hidden bg-[#041510] shadow-sm cursor-pointer"
                    >
                      <img
                        src={proj.image}
                        alt={`${proj.title} — ${proj.category} client website built by ZIVDEV`}
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </motion.a>
                  ))}
                  <span className="pl-5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E744D]">
                    Live Client Work
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-base sm:text-lg text-[#041510]">
                  Responsive Across Every Screen
                </h3>
                <p className="text-xs sm:text-sm font-sans text-[#0A241D]/80 leading-relaxed">
                  We focus on clean professional layouts, effortless navigation, and reliable
                  experiences crafted from scratch across desktop and mobile.
                </p>
              </div>
            </motion.div>

            {/* Column 3: Stacked Vibrant Emerald Card (#00D285) + Compact Dark Auto-Cycling Bar (#06211A) */}
            <div className="md:col-span-2 lg:col-span-1 flex flex-col gap-5 sm:gap-6 h-full">
              {/* Top Vibrant ZivDev Emerald Accent Card */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 24,
                  scale: shouldReduceMotion ? 1 : 0.97,
                }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] as const }}
                className="group rounded-3xl bg-[#00D285] text-[#041510] p-6 sm:p-7 flex-1 flex flex-col justify-between shadow-[0_18px_40px_rgba(0,210,133,0.18)] relative overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#041510]/80">
                    03 · Practical Functionality
                  </span>
                  <motion.div
                    whileHover={shouldReduceMotion ? undefined : { rotate: 12 }}
                    className="h-8 w-8 rounded-lg bg-[#041510]/10 text-[#041510] flex items-center justify-center shrink-0"
                  >
                    <Wrench size={15} strokeWidth={2.2} />
                  </motion.div>
                </div>

                <div className="py-3">
                  <div className="font-display font-extrabold text-3xl sm:text-[2.4rem] tracking-tight text-[#041510] leading-[1.06]">
                    Purpose-Built
                  </div>
                </div>

                <p className="text-xs sm:text-sm font-sans font-medium text-[#041510]/85 leading-relaxed">
                  We build with a real goal — helping customers contact you, explore services, send
                  enquiries, or use a custom business system.
                </p>
              </motion.div>

              {/* Bottom Dark Compact Bar Card (Auto-Cycling 04 Clear Communication <-> 05 Solutions That Can Grow) */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 20,
                  scale: shouldReduceMotion ? 1 : 0.97,
                }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] as const }}
                onMouseEnter={() => setIsCompactHovered(true)}
                onMouseLeave={() => setIsCompactHovered(false)}
                className="rounded-3xl bg-[#06211A] border border-[#00D285]/45 text-white px-6 py-5 shadow-[0_14px_34px_rgba(0,0,0,0.45)] flex flex-col justify-between gap-3 relative overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#00D285]">
                    {compactGrowPoints[activeCompactIdx].num} · ZivDev Standard
                  </span>

                  <div className="flex items-center gap-1.5">
                    {compactGrowPoints.map((pt, idx) => (
                      <button
                        key={pt.num}
                        type="button"
                        onClick={() => setActiveCompactIdx(idx)}
                        className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                          activeCompactIdx === idx
                            ? "bg-[#00D285] text-[#041510]"
                            : "bg-[#041510] text-[#A4CBB7] border border-[#00D285]/25 hover:border-[#00D285]/60"
                        }`}
                      >
                        {pt.num}
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={compactGrowPoints[activeCompactIdx].num}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] as const }}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <h3 className="font-display font-bold text-sm sm:text-base text-white truncate">
                        {compactGrowPoints[activeCompactIdx].title}
                      </h3>
                      <p className="text-[11px] sm:text-xs font-sans text-[#A4CBB7] leading-snug">
                        {compactGrowPoints[activeCompactIdx].desc}
                      </p>
                    </div>
                    <div className="font-display font-extrabold text-xl sm:text-2xl text-[#00D285] tracking-tight shrink-0">
                      {compactGrowPoints[activeCompactIdx].metric}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {!shouldReduceMotion && (
                  <motion.div
                    key={`progress-${activeCompactIdx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isCompactHovered ? 0.3 : 1 }}
                    transition={{ duration: isCompactHovered ? 0.2 : 3.5, ease: "linear" }}
                    className="h-[2px] w-full bg-[#00D285]/55 origin-left rounded-full"
                    aria-hidden="true"
                  />
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Meet the Founder */}
      <section className="py-14 sm:py-20 md:py-28 bg-[#FAF9F6] border-b border-[#00D285]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 28,
              scale: shouldReduceMotion ? 1 : 0.98,
            }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
            className="max-w-4xl mx-auto rounded-2xl bg-white border border-[#00D285]/20 p-6 sm:p-10 md:p-12 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center"
          >
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className="w-44 h-52 sm:w-52 sm:h-60 rounded-2xl overflow-hidden border border-[#00D285]/30 bg-[#041510] shadow-sm"
              >
                <img
                  src={founderImg}
                  alt="Ashutosh Kumar Srivastava — Founder of ZIVDEV Web Development Studio"
                  width={208}
                  height={240}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
            </div>

            <div className="md:col-span-8 space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-2.5 justify-center md:justify-start">
                <span className="h-px w-5 bg-[#0E744D]/60" />
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#0E744D] font-bold">
                  Meet the Founder
                </span>
              </div>

              <div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#041510] tracking-tight">
                  Ashutosh Kumar Srivastava
                </h2>
                <p className="text-xs sm:text-sm font-mono text-[#0E744D] font-bold uppercase tracking-wider mt-1">
                  Founder, ZivDev
                </p>
              </div>

              <div className="space-y-3 text-sm sm:text-base font-sans text-[#0A241D]/85 leading-relaxed">
                <p>
                  ZivDev was started with a simple idea: helping businesses make better use of
                  technology.
                </p>
                <p>
                  I believe good digital solutions should not be complicated or out of reach. They
                  should solve real problems, make businesses look professional and create better
                  ways to connect with customers.
                </p>
                <p className="font-medium text-[#041510]">
                  At ZivDev, we bring that idea to life through websites, custom software and
                  digital solutions.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="https://www.instagram.com/zivdevofficial?stkn=dDVtNHN6OGVrbHZ4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#041510] hover:text-[#0E744D] transition-colors py-1.5 px-3.5 rounded-lg bg-[#00D285]/12 border border-[#00D285]/25 hover:border-[#00D285]/55"
                >
                  <Instagram size={13} className="text-[#0E744D]" />
                  <span>@zivdevofficial</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="py-16 sm:py-24 md:py-28 bg-[#041510] text-white text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
            className="space-y-4"
          >
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-display font-extrabold uppercase tracking-tight leading-tight text-balance">
              Let’s Build Something That{" "}
              <span className="text-[#00D285]">Works for Your Business.</span>
            </h2>

            <p className="text-sm sm:text-lg text-[#A4CBB7] font-sans leading-relaxed max-w-xl mx-auto">
              Have an idea, a business to grow or a process you’d like to improve? Let’s discuss
              what you need and find the right solution.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="pt-2 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
          >
            <MagneticButton
              variant="primary"
              href="/start-a-project"
              onClick={(e) => {
                e?.preventDefault();
                onNavigate("/start-a-project");
              }}
              className="!py-3.5 !px-6 sm:!py-4 sm:!px-7 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider whitespace-nowrap shrink-0"
            >
              <span>DISCUSS YOUR PROJECT</span>
              <ArrowRight size={15} />
            </MagneticButton>

            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services");
              }}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-6 sm:py-4 sm:px-7 rounded-lg font-mono text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#06211A] hover:bg-[#092C22] text-[#E8F7EE] border border-[#00D285]/30 hover:border-[#00D285]/60 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>EXPLORE OUR SERVICES</span>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
