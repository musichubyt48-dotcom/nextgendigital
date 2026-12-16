import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PricingCard3D } from "@/components/studio/PricingCard3D";
import { websiteDevelopmentPlans, onlineBusinessPackages } from "@/lib/studioCatalog";

interface PricingSectionProps {
  onSelectPlan: (planName: string, budgetRange: string) => void;
  onExploreFullPricing: () => void;
}

export function PricingSection({ onSelectPlan, onExploreFullPricing }: PricingSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="pricing"
      className="py-14 sm:py-20 md:py-28 bg-[#FAF9F6] border-t border-[#00D285]/15 relative overflow-hidden scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-12 border-b border-[#00D285]/15"
        >
          <div className="space-y-2 sm:space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#0E744D] font-semibold">
              <motion.span
                initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="h-px w-6 bg-[#00D285] origin-left"
              />
              <span>06 / Website Plans &amp; Business Packages</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-fluid-section font-display font-bold uppercase text-[#041510] tracking-tight leading-tight">
              Clear Plans &amp;{" "}
              <span className="underline decoration-[#00D285] decoration-4 underline-offset-8">
                Packages.
              </span>
            </h2>

            <p className="text-xs sm:text-base font-sans text-[#0A241D]/75 max-w-2xl leading-relaxed">
              Choose between standalone Website Development plans or complete Online Business
              Packages — with 1 year domain and hosting included. Maintenance is optional and
              separate.
            </p>
          </div>

          <motion.a
            href="/pricing"
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            onClick={(e) => {
              e.preventDefault();
              onExploreFullPricing();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] text-xs font-mono font-bold uppercase tracking-wider group self-start md:self-end cursor-pointer transition-colors shrink-0"
          >
            <span>Compare Packages &amp; Full Rates</span>
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform text-[#00D285] group-hover:text-[#041510]"
            />
          </motion.a>
        </motion.div>

        {/* Category 1: Standalone Website Development Plans */}
        <div className="mt-8 sm:mt-12 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#00D285]/12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#0E744D] font-bold block">
                Category 01
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#041510]">
                Website Development
              </h3>
            </div>
            <p className="text-xs font-sans text-[#0A241D]/70">
              Standalone website development plans tailored to your stage and page requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-5 items-stretch">
            {websiteDevelopmentPlans.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 28,
                  scale: shouldReduceMotion ? 1 : 0.96,
                }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  delay: idx * 0.07,
                  duration: 0.48,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
                className="flex"
              >
                <PricingCard3D
                  plan={pkg}
                  compact={true}
                  titleTag="h4"
                  onSelect={(name, price) => onSelectPlan(name, price)}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Category 2: Online Business Packages */}
        <div className="mt-12 sm:mt-14 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#00D285]/12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#0E744D] font-bold block">
                Category 02
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#041510]">
                Online Business Packages
              </h3>
            </div>
            <p className="text-xs font-sans text-[#0A241D]/70">
              Complete digital solutions combining website development with business-focused digital
              services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
            {onlineBusinessPackages.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 28,
                  scale: shouldReduceMotion ? 1 : 0.96,
                }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  delay: idx * 0.09,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
                className="flex"
              >
                <PricingCard3D
                  plan={pkg}
                  titleTag="h4"
                  onSelect={(name, price) => onSelectPlan(name, price)}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Animated Individual Services, Maintenance & Comparison Callout */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={shouldReduceMotion ? undefined : { y: -3 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] as const }}
          className="mt-10 sm:mt-12 bg-[#F4FAF6] rounded-2xl p-6 sm:p-8 border border-[#00D285]/20 hover:border-[#00D285]/45 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        >
          <div className="space-y-1.5 text-center lg:text-left">
            <h3 className="font-display font-bold text-base sm:text-lg text-[#041510]">
              Looking for individual services, monthly maintenance, or side-by-side comparison?
            </h3>
            <p className="text-xs sm:text-sm text-[#0A241D]/75 max-w-2xl">
              View standalone rates starting at ₹499 (Google Review QR System, GBP Setup, Website
              Development plans), optional Monthly Maintenance plans from ₹499/mo, and full payment
              policies.
            </p>
          </div>
          <motion.a
            href="/pricing"
            onClick={(e) => {
              e.preventDefault();
              onExploreFullPricing();
            }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-mono text-xs font-bold uppercase tracking-wider bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors shrink-0 cursor-pointer group"
          >
            <span>View Full Pricing &amp; Policies</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export default PricingSection;
