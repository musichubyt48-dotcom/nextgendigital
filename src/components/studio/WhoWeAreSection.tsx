import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import founderImg from "@/assets/opt/founder_ashutosh.webp";

interface WhoWeAreSectionProps {
  onExploreAbout: () => void;
  onNavigate?: (path: string) => void;
}

export function WhoWeAreSection({ onExploreAbout, onNavigate }: WhoWeAreSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const pillars = [
    {
      num: "01",
      title: "Built Around Your Business",
      desc: "We don't believe every business needs the same solution. We understand your requirements before recommending what to build.",
    },
    {
      num: "02",
      title: "Clean & Modern Design",
      desc: "We focus on professional layouts, easy navigation and experiences that work across devices.",
    },
    {
      num: "03",
      title: "Practical Functionality",
      desc: "We build with a purpose — whether that's helping customers contact you, explore your services, make enquiries or use a business system.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="py-14 sm:py-20 md:py-28 bg-[#F8FAF9] border-t border-[#00D285]/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start"
        >
          {/* Left Column: About ZivDev Summary */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.22em] text-[#0E744D] font-semibold">
                <motion.span
                  initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="h-px w-6 bg-[#00D285] origin-left"
                />
                <span>02 / About ZivDev</span>
              </div>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="text-2xl sm:text-3xl md:text-fluid-section font-display font-bold uppercase text-[#041510] tracking-tight leading-tight text-balance"
            >
              Digital Experiences That{" "}
              <span className="text-[#041510] underline decoration-[#00D285] decoration-4 underline-offset-8">
                Move Businesses Forward.
              </span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg font-normal text-[#0A241D]/85 leading-relaxed max-w-xl"
            >
              ZivDev is a digital studio focused on building professional websites, custom software
              and practical digital solutions for businesses across{" "}
              <a
                href="/website-development-siliguri"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("/website-development-siliguri");
                  }
                }}
                className="font-medium text-[#041510] underline decoration-[#00D285]/70 underline-offset-4 hover:text-[#0E744D] transition-colors"
              >
                Siliguri
              </a>
              ,{" "}
              <a
                href="/website-development-sikkim"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("/website-development-sikkim");
                  }
                }}
                className="font-medium text-[#041510] underline decoration-[#00D285]/70 underline-offset-4 hover:text-[#0E744D] transition-colors"
              >
                Sikkim, Gangtok
              </a>
              , North Bengal, and worldwide — turning ideas into digital experiences built around
              real business needs.
            </motion.p>

            <motion.div variants={itemVariants}>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreAbout();
                }}
                className="inline-flex items-center gap-2 text-sm font-mono font-bold uppercase tracking-wider text-[#041510] hover:text-[#0E744D] group pt-2 cursor-pointer transition-colors"
              >
                <span>READ OUR STORY</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform text-[#00D285]"
                />
              </a>
            </motion.div>

            {/* Founder Preview Card */}
            <motion.div
              variants={itemVariants}
              whileHover={shouldReduceMotion ? undefined : { x: 3 }}
              transition={{ duration: 0.2 }}
              className="pt-6 border-t border-[#00D285]/15 flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#00D285]/30 shrink-0 bg-[#041510]">
                <img
                  src={founderImg}
                  alt="Ashutosh Kumar Srivastava - Founder of ZIVDEV Web Development Studio"
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-0.5">
                <h3 className="font-display font-bold text-base sm:text-lg text-[#041510] tracking-tight">
                  Ashutosh Kumar Srivastava
                </h3>
                <p className="font-mono text-xs text-[#0E744D] font-bold uppercase tracking-wider">
                  Founder, ZivDev
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: What Makes ZivDev Different */}
          <motion.div variants={itemVariants} className="lg:col-span-6 space-y-6">
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl p-6 sm:p-10 border border-[#00D285]/20 shadow-sm space-y-8"
            >
              <ScrollRevealText className="text-base sm:text-lg text-[#0A241D]/80 leading-relaxed">
                We believe every business deserves a strong online presence and technology that
                makes everyday work easier — from a simple landing page to a complete business
                system.
              </ScrollRevealText>

              <div className="space-y-5 pt-4 border-t border-[#00D285]/15">
                {pillars.map((item, idx) => (
                  <motion.div
                    key={item.num}
                    initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      delay: 0.08 + idx * 0.08,
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1] as const,
                    }}
                    className="flex items-start gap-4"
                  >
                    <span className="font-mono text-xs font-bold text-[#041510] bg-[#00D285]/15 border border-[#00D285]/25 px-2.5 py-1 rounded-md shrink-0 tabular-nums">
                      {item.num}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-base sm:text-lg text-[#041510]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#0A241D]/75 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default WhoWeAreSection;
