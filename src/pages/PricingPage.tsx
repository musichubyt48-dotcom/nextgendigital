import {
  Check,
  ArrowRight,
  ArrowDown,
  Shield,
  MessageCircle,
  FileText,
  Wrench,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { FaqSection } from "@/components/studio/FaqSection";
import { PricingCard3D } from "@/components/studio/PricingCard3D";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  websiteDevelopmentPlans,
  onlineBusinessPackages,
  comparisonTable,
  websiteComparisonTable,
  individualServices,
  monthlyMaintenancePlans,
  pricingPolicies,
} from "@/lib/studioCatalog";

interface PricingPageProps {
  onNavigate: (path: string) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleSelectPlan = (planName: string, _price: string) => {
    onNavigate(`/start-a-project?bundle=${encodeURIComponent(planName)}`);
  };

  const handleQuoteContact = (serviceTitle: string) => {
    onNavigate(`/contact?service=${encodeURIComponent(serviceTitle)}`);
  };

  const getWhatsAppUrl = (subject: string) => {
    const text = `Hello ZIVDEV! I would like to enquire about *${subject}*. Please share the next steps and timeline.`;
    return `https://wa.me/918509332038?text=${encodeURIComponent(text)}`;
  };

  const scrollToPackages = () => {
    const el = document.getElementById("pricing-packages-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full overflow-x-clip flex flex-col bg-[#FAF9F6] selection:bg-[#00D285] selection:text-[#041510]">
      {/* 1. Centered Spotlight Pricing Hero with Subtle Growth Sign Background */}
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-22 md:pt-40 md:pb-26 bg-[#041510] text-white border-b border-[#00D285]/15 relative overflow-hidden">
        {/* Background Growth Sign SVG (Ascending Bars + Rising Growth Trendline Arrow) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <motion.svg
            viewBox="0 0 1200 420"
            fill="none"
            className="w-full max-w-6xl h-full opacity-[0.14]"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Subtle Ascending Growth Bars */}
            <motion.rect
              x="140"
              y="310"
              width="70"
              height="110"
              rx="8"
              fill="#00D285"
              fillOpacity="0.16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            />
            <motion.rect
              x="310"
              y="265"
              width="70"
              height="155"
              rx="8"
              fill="#00D285"
              fillOpacity="0.2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            />
            <motion.rect
              x="480"
              y="225"
              width="70"
              height="195"
              rx="8"
              fill="#00D285"
              fillOpacity="0.24"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
            <motion.rect
              x="650"
              y="175"
              width="70"
              height="245"
              rx="8"
              fill="#00D285"
              fillOpacity="0.28"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            />
            <motion.rect
              x="820"
              y="120"
              width="70"
              height="300"
              rx="8"
              fill="#00D285"
              fillOpacity="0.34"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            />
            <motion.rect
              x="990"
              y="60"
              width="70"
              height="360"
              rx="8"
              fill="#00D285"
              fillOpacity="0.4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            />

            {/* Upward Growth Trendline Arrow */}
            <motion.path
              d="M110 345 L335 280 L515 240 L690 165 L860 128 L1045 45"
              stroke="#00D285"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] as const }}
            />
            <motion.path
              d="M1008 43 L1048 44 L1035 82"
              stroke="#00D285"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            />
          </motion.svg>
        </div>

        {/* Subtle Radial Spotlight */}
        <motion.div
          aria-hidden="true"
          animate={
            shouldReduceMotion ? undefined : { scale: [1, 1.07, 1], opacity: [0.12, 0.18, 0.12] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[340px] rounded-full bg-[#00D285] blur-[160px]"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }}
            className="inline-flex items-center justify-center gap-3"
          >
            <motion.span
              initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.45 }}
              className="h-px w-6 bg-[#00D285] origin-right"
            />
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#00D285] font-bold">
              Services, Packages &amp; Pricing
            </span>
            <motion.span
              initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.45 }}
              className="h-px w-6 bg-[#00D285] origin-left"
            />
          </motion.div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold uppercase text-white tracking-tight leading-[1.04] text-balance overflow-hidden">
            <motion.span
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] as const }}
              className="block"
            >
              Simple, Clear Pricing.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] as const }}
              className="block text-[#00D285]"
            >
              Built For Growing Businesses.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] as const }}
            className="text-sm sm:text-base md:text-lg font-sans text-[#E8F7EE]/90 max-w-2xl mx-auto leading-relaxed"
          >
            Standalone Website Development plans, complete Online Business Packages, individual
            services, and optional monthly support — tailored for businesses at any stage. One year
            of domain and hosting included in stated website plans and packages.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="pt-2 flex flex-wrap items-center justify-center gap-3.5"
          >
            <MagneticButton
              variant="primary"
              onClick={scrollToPackages}
              className="!py-3.5 !px-6 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider whitespace-nowrap shrink-0"
            >
              <span>Explore Packages</span>
              <ArrowDown size={15} />
            </MagneticButton>

            <a
              href="/start-a-project?bundle=Custom"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/start-a-project?bundle=Custom");
              }}
              className="inline-flex items-center gap-2 py-3.5 px-5 rounded-lg font-mono text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#06211A] hover:bg-[#092C22] text-[#E8F7EE] border border-[#00D285]/30 hover:border-[#00D285]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Request Custom Quote</span>
              <ArrowRight size={14} className="text-[#00D285]" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. CATEGORY 1: WEBSITE DEVELOPMENT */}
      <section
        id="pricing-packages-grid"
        className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full scroll-mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#00D285]/15 pb-4 mb-8"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#0E744D] font-bold block">
              01 / Website Development
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#041510]">
              Website Development
            </h2>
            <p className="text-xs sm:text-sm font-sans text-[#0A241D]/75 mt-1">
              Standalone website development plans structured around your pages, features, and
              business goals.
            </p>
          </div>
          <div className="text-xs font-mono text-[#0A241D]/70 shrink-0">
            50% advance to start · Remaining 50% before handover
          </div>
        </motion.div>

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
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: idx * 0.08,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1] as const,
              }}
              className="flex"
            >
              <PricingCard3D
                plan={pkg}
                compact={true}
                onSelect={(planName, price) => handleSelectPlan(planName, price)}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. CATEGORY 2: ONLINE BUSINESS PACKAGES */}
      <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-[#00D285]/15">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#00D285]/15 pb-4 mb-8"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#0E744D] font-bold block">
              02 / Online Business Packages
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#041510]">
              Online Business Packages
            </h2>
            <p className="text-xs sm:text-sm font-sans text-[#0A241D]/75 mt-1">
              Complete digital solutions combining website development with business-focused digital
              services.
            </p>
          </div>
          <div className="text-xs font-mono text-[#0A241D]/70 shrink-0">
            1-Year Domain &amp; Hosting Included · Digital Services Integrated
          </div>
        </motion.div>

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
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: idx * 0.09,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1] as const,
              }}
              className="flex"
            >
              <PricingCard3D
                plan={pkg}
                onSelect={(planName, price) => handleSelectPlan(planName, price)}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. COMPARE PACKAGES & WEBSITE PLANS TABLES */}
      <section className="py-10 sm:py-16 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full space-y-8 sm:space-y-10">
        {/* Table A: Online Business Packages Comparison (Real Table on Mobile, Tablet & Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
          className="bg-white rounded-2xl p-3 sm:p-7 md:p-10 border border-[#00D285]/20 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 sm:mb-8 pb-4 border-b border-[#00D285]/15">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-5 bg-[#0E744D]/60" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#0E744D]">
                  03 / Compare Packages
                </span>
              </div>
              <h2 className="font-display font-bold text-xl sm:text-3xl text-[#041510] tracking-tight">
                Side-by-Side Online Business Package Comparison
              </h2>
              <p className="text-xs sm:text-sm text-[#0A241D]/75 font-sans max-w-2xl">
                Compare deliverables across our three Online Business Packages. Optional maintenance
                and custom systems outside package scope are quoted separately.
              </p>
            </div>
          </div>

          <div className="w-full rounded-xl border border-[#00D285]/20 overflow-hidden">
            <table className="w-full table-fixed sm:table-auto text-left font-mono border-collapse">
              <thead>
                <tr className="border-b border-[#00D285]/20 text-[#041510] uppercase bg-[#F4FAF6]">
                  <th className="py-2.5 px-1.5 sm:py-4 sm:px-4 font-bold w-[36%] sm:w-[34%] align-bottom border-r border-[#00D285]/15">
                    <span className="hidden sm:block text-[10px] text-[#0A241D]/60 font-semibold">
                      PACKAGE COMPARISON
                    </span>
                    <span className="text-[10px] sm:text-sm font-bold text-[#041510] leading-tight block">
                      Feature
                    </span>
                  </th>

                  <th className="py-2.5 px-1 sm:py-4 sm:px-4 text-center w-[21%] sm:w-[22%] align-bottom border-r border-[#00D285]/15">
                    <span className="text-[8px] sm:text-[10px] text-[#0A241D]/60 block">
                      PKG 01
                    </span>
                    <div className="font-display font-bold text-[10px] sm:text-sm md:text-base text-[#041510] leading-tight">
                      Online Presence
                    </div>
                    <div className="mt-0.5 sm:mt-1 font-bold text-[11px] sm:text-base text-[#041510] tabular-nums">
                      ₹5,999
                    </div>
                  </th>

                  <th className="py-2.5 px-1 sm:py-4 sm:px-4 text-center w-[22%] sm:w-[22%] bg-[#06211A] text-white border-x-2 border-t-2 border-[#00D285] align-bottom">
                    <span className="inline-block text-[7.5px] sm:text-[9px] font-bold text-[#041510] bg-[#00D285] px-1 sm:px-2 py-0.5 rounded mb-0.5 sm:mb-1">
                      <span className="sm:hidden">POPULAR</span>
                      <span className="hidden sm:inline">PACKAGE 02 · POPULAR</span>
                    </span>
                    <div className="font-display font-extrabold text-[10px] sm:text-sm md:text-base text-white leading-tight">
                      Business Growth
                    </div>
                    <div className="mt-0.5 sm:mt-1 font-extrabold text-[11px] sm:text-base text-[#00D285] tabular-nums">
                      ₹12,999
                    </div>
                  </th>

                  <th className="py-2.5 px-1 sm:py-4 sm:px-4 text-center w-[21%] sm:w-[22%] align-bottom">
                    <span className="text-[8px] sm:text-[10px] text-[#0A241D]/60 block">
                      <span className="sm:hidden">PKG 03</span>
                      <span className="hidden sm:inline">PACKAGE 03 · COMPLETE</span>
                    </span>
                    <div className="font-display font-bold text-[10px] sm:text-sm md:text-base text-[#041510] leading-tight">
                      Advanced Growth
                    </div>
                    <div className="mt-0.5 sm:mt-1 font-bold text-[11px] sm:text-base text-[#041510] tabular-nums">
                      ₹19,999
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#00D285]/12 font-mono text-[9.5px] sm:text-xs">
                {comparisonTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#F4FAF6]/80 transition-colors">
                    <td className="py-2 px-1.5 sm:py-3 sm:px-4 font-semibold sm:font-medium text-[#041510] leading-tight sm:leading-snug border-r border-[#00D285]/12 break-words">
                      {row.feature}
                    </td>

                    <td className="py-2 px-1 sm:py-3 sm:px-4 text-center text-[#0A241D]/80 border-r border-[#00D285]/12 align-middle">
                      {typeof row.onlinePresence === "boolean" ? (
                        row.onlinePresence ? (
                          <div className="flex justify-center">
                            <span className="h-4 w-4 sm:h-5 sm:w-5 rounded bg-[#00D285]/15 text-[#0E744D] flex items-center justify-center">
                              <Check size={11} strokeWidth={3} />
                            </span>
                          </div>
                        ) : (
                          <span className="text-[#0A241D]/30 font-bold">—</span>
                        )
                      ) : (
                        <span className="font-semibold text-[#041510] leading-tight block break-words">
                          {row.onlinePresence}
                        </span>
                      )}
                    </td>

                    <td className="py-2 px-1 sm:py-3 sm:px-4 text-center bg-[#06211A] text-white border-x-2 border-[#00D285]/80 font-semibold align-middle">
                      {typeof row.businessGrowth === "boolean" ? (
                        row.businessGrowth ? (
                          <div className="flex justify-center">
                            <span className="h-4 w-4 sm:h-5 sm:w-5 rounded bg-[#00D285] text-[#041510] flex items-center justify-center">
                              <Check size={11} strokeWidth={3.5} />
                            </span>
                          </div>
                        ) : (
                          <span className="text-white/30 font-bold">—</span>
                        )
                      ) : (
                        <span className="text-[#00D285] font-bold leading-tight block break-words">
                          {row.businessGrowth}
                        </span>
                      )}
                    </td>

                    <td className="py-2 px-1 sm:py-3 sm:px-4 text-center text-[#0A241D]/80 align-middle">
                      {typeof row.advancedGrowth === "boolean" ? (
                        row.advancedGrowth ? (
                          <div className="flex justify-center">
                            <span className="h-4 w-4 sm:h-5 sm:w-5 rounded bg-[#00D285]/15 text-[#0E744D] flex items-center justify-center">
                              <Check size={11} strokeWidth={3} />
                            </span>
                          </div>
                        ) : (
                          <span className="text-[#0A241D]/30 font-bold">—</span>
                        )
                      ) : (
                        <span className="font-semibold text-[#041510] leading-tight block break-words">
                          {row.advancedGrowth}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>

              <tfoot>
                <tr className="border-t-2 border-[#00D285]/20 bg-[#F4FAF6]">
                  <td className="py-2.5 px-1.5 sm:py-4 sm:px-4 text-[9.5px] sm:text-xs font-mono text-[#0A241D]/70 font-semibold border-r border-[#00D285]/12">
                    <span className="sm:hidden">Choose plan</span>
                    <span className="hidden sm:inline">Select package to enquire</span>
                  </td>

                  <td className="py-2.5 px-1 sm:py-4 sm:px-2 text-center border-r border-[#00D285]/12">
                    <a
                      href={`/start-a-project?bundle=${encodeURIComponent("Online Presence Package")}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPlan("Online Presence Package", "₹5,999");
                      }}
                      className="inline-block w-full py-2 px-1 sm:py-2.5 sm:px-3 rounded-lg font-mono text-[9px] sm:text-[11px] font-bold uppercase bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer leading-tight"
                    >
                      <span className="sm:hidden">Select</span>
                      <span className="hidden sm:inline">Select Online Presence</span>
                    </a>
                  </td>

                  <td className="py-2.5 px-1 sm:py-4 sm:px-2 text-center bg-[#06211A] border-x-2 border-b-2 border-[#00D285]">
                    <a
                      href={`/start-a-project?bundle=${encodeURIComponent("Business Growth Package")}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPlan("Business Growth Package", "₹12,999");
                      }}
                      className="inline-block w-full py-2 px-1 sm:py-2.5 sm:px-3 rounded-lg font-mono text-[9px] sm:text-[11px] font-bold uppercase bg-[#00D285] text-[#041510] hover:bg-[#00e599] transition-colors cursor-pointer leading-tight"
                    >
                      <span className="sm:hidden">Select</span>
                      <span className="hidden sm:inline">Select Business Growth</span>
                    </a>
                  </td>

                  <td className="py-2.5 px-1 sm:py-4 sm:px-2 text-center">
                    <a
                      href={`/start-a-project?bundle=${encodeURIComponent("Advanced Growth Package")}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPlan("Advanced Growth Package", "₹19,999");
                      }}
                      className="inline-block w-full py-2 px-1 sm:py-2.5 sm:px-3 rounded-lg font-mono text-[9px] sm:text-[11px] font-bold uppercase bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer leading-tight"
                    >
                      <span className="sm:hidden">Select</span>
                      <span className="hidden sm:inline">Select Advanced Growth</span>
                    </a>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </motion.div>

        {/* Table B: Website Development Plans Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
          className="bg-white rounded-2xl p-3 sm:p-7 md:p-10 border border-[#00D285]/20 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 sm:mb-8 pb-4 border-b border-[#00D285]/15">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-5 bg-[#0E744D]/60" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#0E744D]">
                  04 / Compare Website Plans
                </span>
              </div>
              <h2 className="font-display font-bold text-xl sm:text-3xl text-[#041510] tracking-tight">
                Side-by-Side Website Development Plan Comparison
              </h2>
              <p className="text-xs sm:text-sm text-[#0A241D]/75 font-sans max-w-2xl">
                Compare all 5 standalone Website Development plans — from single-page landing sites
                to our popular multi-page Business Website Plan and custom Advanced Website Plan
                with a dedicated admin panel.
              </p>
            </div>
            <span className="lg:hidden text-[10px] font-mono uppercase tracking-wider text-[#0E744D] font-bold shrink-0">
              Swipe table to view all 5 plans →
            </span>
          </div>

          <div className="w-full overflow-x-auto overscroll-x-contain rounded-xl border border-[#00D285]/20">
            <table className="w-full min-w-[600px] lg:min-w-full text-left font-mono border-collapse">
              <thead>
                <tr className="border-b border-[#00D285]/20 text-[#041510] uppercase bg-[#F4FAF6]">
                  <th className="sticky left-0 z-10 bg-[#F4FAF6] py-3 px-2.5 sm:py-4 sm:px-4 font-bold w-[145px] sm:w-[200px] lg:w-[24%] align-bottom border-r border-[#00D285]/20 shadow-[2px_0_8px_rgba(4,21,16,0.04)]">
                    <span className="text-[9px] sm:text-[10px] text-[#0A241D]/60 block font-semibold">
                      WEBSITE PLANS
                    </span>
                    <span className="text-[11px] sm:text-sm font-bold text-[#041510]">
                      Included Feature
                    </span>
                  </th>

                  <th className="py-3 px-2 sm:py-4 sm:px-3 text-center w-[95px] sm:w-[15%] align-bottom border-r border-[#00D285]/12">
                    <span className="text-[8.5px] sm:text-[9.5px] text-[#0A241D]/60 block">
                      1 PAGE
                    </span>
                    <div className="font-display font-bold text-[11px] sm:text-sm text-[#041510] leading-tight">
                      Landing Page
                    </div>
                    <div className="mt-1 font-bold text-xs sm:text-base text-[#041510] tabular-nums">
                      ₹2,999
                    </div>
                  </th>

                  <th className="py-3 px-2 sm:py-4 sm:px-3 text-center w-[95px] sm:w-[15%] align-bottom border-r border-[#00D285]/12">
                    <span className="text-[8.5px] sm:text-[9.5px] text-[#0A241D]/60 block">
                      UP TO 5 PAGES
                    </span>
                    <div className="font-display font-bold text-[11px] sm:text-sm text-[#041510] leading-tight">
                      Starter Plan
                    </div>
                    <div className="mt-1 font-bold text-xs sm:text-base text-[#041510] tabular-nums">
                      ₹4,999
                    </div>
                  </th>

                  <th className="py-3 px-2 sm:py-4 sm:px-3 text-center w-[95px] sm:w-[15%] align-bottom border-r border-[#00D285]/12">
                    <span className="text-[8.5px] sm:text-[9.5px] text-[#0A241D]/60 block">
                      ONLINE STORE
                    </span>
                    <div className="font-display font-bold text-[11px] sm:text-sm text-[#041510] leading-tight">
                      E-commerce
                    </div>
                    <div className="mt-1 font-bold text-xs sm:text-base text-[#041510] tabular-nums">
                      ₹9,999
                    </div>
                  </th>

                  <th className="py-3 px-2 sm:py-4 sm:px-3 text-center w-[110px] sm:w-[16%] bg-[#06211A] text-white border-x-2 border-t-2 border-[#00D285] align-bottom">
                    <span className="inline-block text-[8px] sm:text-[9px] font-bold text-[#041510] bg-[#00D285] px-1.5 py-0.5 rounded mb-1">
                      POPULAR
                    </span>
                    <div className="font-display font-extrabold text-[11px] sm:text-sm text-white leading-tight">
                      Business Website
                    </div>
                    <div className="mt-1 font-extrabold text-xs sm:text-base text-[#00D285] tabular-nums">
                      ₹10,999
                    </div>
                  </th>

                  <th className="py-3 px-2 sm:py-4 sm:px-3 text-center w-[105px] sm:w-[15%] align-bottom">
                    <span className="text-[8.5px] sm:text-[9.5px] text-[#0E744D] font-bold block">
                      + ADMIN PANEL
                    </span>
                    <div className="font-display font-bold text-[11px] sm:text-sm text-[#041510] leading-tight">
                      Advanced Plan
                    </div>
                    <div className="mt-1 font-bold text-xs sm:text-base text-[#041510] tabular-nums">
                      ₹15,999+
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#00D285]/12 font-mono text-[10px] sm:text-xs">
                {websiteComparisonTable.map((row, idx) => {
                  const renderCell = (val: boolean | string, isHighlighted: boolean) => {
                    if (typeof val === "boolean") {
                      if (val) {
                        return (
                          <div className="flex justify-center">
                            <span
                              className={`h-4 w-4 sm:h-5 sm:w-5 rounded flex items-center justify-center ${
                                isHighlighted
                                  ? "bg-[#00D285] text-[#041510]"
                                  : "bg-[#00D285]/15 text-[#0E744D]"
                              }`}
                            >
                              <Check size={11} strokeWidth={isHighlighted ? 3.5 : 3} />
                            </span>
                          </div>
                        );
                      }
                      return (
                        <span
                          className={`font-bold ${
                            isHighlighted ? "text-white/30" : "text-[#0A241D]/30"
                          }`}
                        >
                          —
                        </span>
                      );
                    }
                    return (
                      <span
                        className={`leading-tight block ${
                          isHighlighted
                            ? "text-[#00D285] font-bold"
                            : "font-semibold text-[#041510]"
                        }`}
                      >
                        {val}
                      </span>
                    );
                  };

                  return (
                    <tr key={idx} className="group hover:bg-[#F4FAF6] transition-colors">
                      <td className="sticky left-0 z-10 bg-white group-hover:bg-[#F4FAF6] transition-colors py-2.5 px-2.5 sm:py-3 sm:px-4 font-semibold sm:font-medium text-[#041510] leading-tight sm:leading-snug border-r border-[#00D285]/20 shadow-[2px_0_8px_rgba(4,21,16,0.04)]">
                        {row.feature}
                      </td>
                      <td className="py-2.5 px-2 sm:py-3 sm:px-3 text-center border-r border-[#00D285]/12">
                        {renderCell(row.landingPage, false)}
                      </td>
                      <td className="py-2.5 px-2 sm:py-3 sm:px-3 text-center border-r border-[#00D285]/12">
                        {renderCell(row.starter, false)}
                      </td>
                      <td className="py-2.5 px-2 sm:py-3 sm:px-3 text-center border-r border-[#00D285]/12">
                        {renderCell(row.ecommerce, false)}
                      </td>
                      <td className="py-2.5 px-2 sm:py-3 sm:px-3 text-center bg-[#06211A] text-white border-x-2 border-[#00D285]/80">
                        {renderCell(row.business, true)}
                      </td>
                      <td className="py-2.5 px-2 sm:py-3 sm:px-3 text-center">
                        {renderCell(row.advanced, false)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>

              <tfoot>
                <tr className="border-t-2 border-[#00D285]/20 bg-[#F4FAF6]">
                  <td className="sticky left-0 z-10 bg-[#F4FAF6] py-3 px-2.5 sm:py-4 sm:px-4 text-[10px] sm:text-xs font-mono text-[#0A241D]/70 font-semibold border-r border-[#00D285]/20 shadow-[2px_0_8px_rgba(4,21,16,0.04)]">
                    Select website plan
                  </td>
                  <td className="py-3 px-1.5 sm:py-4 sm:px-2 text-center border-r border-[#00D285]/12">
                    <a
                      href={`/start-a-project?bundle=${encodeURIComponent("Professional Landing Page")}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPlan("Professional Landing Page", "₹2,999");
                      }}
                      className="inline-block w-full py-2 px-2 rounded-lg font-mono text-[9.5px] sm:text-[10.5px] font-bold uppercase bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                    >
                      Select
                    </a>
                  </td>
                  <td className="py-3 px-1.5 sm:py-4 sm:px-2 text-center border-r border-[#00D285]/12">
                    <a
                      href={`/start-a-project?bundle=${encodeURIComponent("Starter Website Plan")}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPlan("Starter Website Plan", "₹4,999");
                      }}
                      className="inline-block w-full py-2 px-2 rounded-lg font-mono text-[9.5px] sm:text-[10.5px] font-bold uppercase bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                    >
                      Select
                    </a>
                  </td>
                  <td className="py-3 px-1.5 sm:py-4 sm:px-2 text-center border-r border-[#00D285]/12">
                    <a
                      href={`/start-a-project?bundle=${encodeURIComponent("E-commerce Website")}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPlan("E-commerce Website", "₹9,999");
                      }}
                      className="inline-block w-full py-2 px-2 rounded-lg font-mono text-[9.5px] sm:text-[10.5px] font-bold uppercase bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                    >
                      Select
                    </a>
                  </td>
                  <td className="py-3 px-1.5 sm:py-4 sm:px-2 text-center bg-[#06211A] border-x-2 border-b-2 border-[#00D285]">
                    <a
                      href={`/start-a-project?bundle=${encodeURIComponent("Business Website Plan")}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPlan("Business Website Plan", "₹10,999");
                      }}
                      className="inline-block w-full py-2 px-2 rounded-lg font-mono text-[9.5px] sm:text-[10.5px] font-bold uppercase bg-[#00D285] text-[#041510] hover:bg-[#00e599] transition-colors cursor-pointer"
                    >
                      Select
                    </a>
                  </td>
                  <td className="py-3 px-1.5 sm:py-4 sm:px-2 text-center">
                    <a
                      href={`/start-a-project?bundle=${encodeURIComponent("Advanced Website Plan")}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPlan("Advanced Website Plan", "₹15,999+");
                      }}
                      className="inline-block w-full py-2 px-2 rounded-lg font-mono text-[9.5px] sm:text-[10.5px] font-bold uppercase bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                    >
                      Select
                    </a>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </motion.div>
      </section>

      {/* 5. INDIVIDUAL SERVICES & PRICING */}
      <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-[#00D285]/15">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#0E744D]/60" />
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#0E744D] font-bold">
                05 / Individual Services &amp; Pricing
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold uppercase text-[#041510] tracking-tight">
              Standalone Services &amp; Rates
            </h2>
            <p className="text-xs sm:text-sm md:text-base font-sans text-[#0A241D]/75 max-w-2xl">
              Need a single website plan, Google Business Profile setup, digital review QR system,
              or custom system quote? Book individual services directly.
            </p>
          </div>
        </motion.div>

        <div className="bg-white rounded-2xl border border-[#00D285]/20 shadow-sm overflow-hidden divide-y divide-[#00D285]/12">
          {individualServices.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
              className="p-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 hover:bg-[#F4FAF6]/80 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#041510]">
                    {item.name}
                  </h3>
                  <span className="text-[11px] font-mono text-[#0E744D] font-semibold">
                    · {item.category}
                  </span>
                </div>
                {item.note && <p className="text-xs font-sans text-[#0A241D]/70">{item.note}</p>}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-[#041510] tabular-nums">
                  {item.price}
                </span>

                <div className="flex items-center gap-2">
                  <motion.a
                    href={`/contact?service=${encodeURIComponent(item.name)}`}
                    whileTap={{ scale: 0.96 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleQuoteContact(item.name);
                    }}
                    className="inline-block px-3.5 py-2 rounded-lg font-mono text-[11px] font-bold uppercase tracking-wider bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                  >
                    Enquire
                  </motion.a>
                  <a
                    href={getWhatsAppUrl(`${item.name} (${item.price})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp enquiry for ${item.name}`}
                    className="p-2 rounded-lg border border-[#00D285]/30 text-[#0E744D] hover:bg-[#00D285] hover:text-[#041510] transition-colors"
                  >
                    <MessageCircle size={15} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. MONTHLY MAINTENANCE PLANS */}
      <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-[#00D285]/15">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="space-y-2 mb-8 sm:mb-10"
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#0E744D]/60" />
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#0E744D] font-bold">
              06 / Monthly Maintenance Plans
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold uppercase text-[#041510] tracking-tight">
            Optional Monthly Maintenance
          </h2>
          <p className="text-xs sm:text-sm md:text-base font-sans text-[#0A241D]/75 max-w-2xl">
            Maintenance is optional and charged separately. Exact coverage depends on the selected
            plan and agreement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {monthlyMaintenancePlans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              transition={{ delay: idx * 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }}
              className="rounded-2xl bg-white border border-[#00D285]/20 p-6 sm:p-7 shadow-sm hover:border-[#00D285]/55 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0E744D]">
                    Monthly Care
                  </span>
                  <Wrench size={17} className="text-[#0E744D]" />
                </div>

                <h3 className="font-display font-bold text-xl text-[#041510]">{plan.name}</h3>

                <div className="flex items-baseline gap-1.5 pt-1">
                  <span className="font-display font-extrabold text-3xl text-[#041510] tabular-nums">
                    {plan.price}
                  </span>
                  <span className="font-mono text-xs text-[#0A241D]/65">{plan.period}</span>
                </div>

                <p className="text-xs sm:text-sm font-sans text-[#0A241D]/75 leading-relaxed pt-1">
                  {plan.description}
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-[#00D285]/15 flex items-center gap-2.5">
                <a
                  href={`/contact?service=${encodeURIComponent(`${plan.name} (${plan.price}/month)`)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleQuoteContact(`${plan.name} (${plan.price}/month)`);
                  }}
                  className="flex-1 text-center py-2.5 px-4 rounded-lg font-mono text-xs font-bold uppercase tracking-wider bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                >
                  Enquire
                </a>
                <a
                  href={getWhatsAppUrl(`${plan.name} (${plan.price} / month)`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider border border-[#00D285]/30 text-[#041510] hover:bg-[#00D285]/15 transition-colors inline-flex items-center gap-1.5"
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. PRICING & BUSINESS POLICIES */}
      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-[#00D285]/15">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-[#F4FAF6] border border-[#00D285]/25 p-6 sm:p-9 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#00D285]/15 pb-4">
            <div className="flex items-center gap-2.5">
              <FileText size={18} className="text-[#0E744D] shrink-0" />
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#0E744D] font-bold block">
                  07 / Pricing &amp; Business Policies
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#041510]">
                  Payment Terms &amp; Scope Policy
                </h2>
              </div>
            </div>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
            {pricingPolicies.map((policy, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm font-sans text-[#0A241D]/85 leading-relaxed"
              >
                <Check size={14} strokeWidth={2.75} className="text-[#0E744D] shrink-0 mt-1" />
                <span>{policy}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-[#00D285]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#0E744D]">
              Regional Plans &amp; Guides
            </span>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono font-bold">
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
        </motion.div>
      </section>

      {/* 7. CUSTOM BUSINESS SYSTEMS QUOTATION CTA */}
      <section className="py-6 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="bg-[#06211A] text-white rounded-2xl p-6 sm:p-10 border border-[#00D285]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 text-center lg:text-left">
            <div className="flex items-center gap-2 justify-center lg:justify-start">
              <Shield size={18} className="text-[#00D285]" />
              <h2 className="font-display font-bold text-lg sm:text-xl text-white">
                Need Custom Business Systems, Booking Engines, or CRM Dashboards?
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#A4CBB7] max-w-2xl font-sans leading-relaxed">
              Advanced features, integrations, and custom dashboards are subject to feasibility,
              agreed development scope, and separate custom quotation. Advertising budget is always
              separate from service fees.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 justify-center">
            <a
              href="/start-a-project?bundle=Custom"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/start-a-project?bundle=Custom");
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider text-[#041510] bg-[#00D285] hover:bg-[#00e599] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request Custom Quote</span>
              <ArrowRight size={14} />
            </a>
            <a
              href={getWhatsAppUrl("Custom Business System Quotation")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider border border-[#00D285]/35 text-white hover:bg-[#00D285]/15 transition-colors whitespace-nowrap"
            >
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <FaqSection onContactClick={() => onNavigate("/contact")} />
    </div>
  );
}

export default PricingPage;
