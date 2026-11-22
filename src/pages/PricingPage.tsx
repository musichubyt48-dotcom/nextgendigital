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
  pricingPlans,
  comparisonTable,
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
    <div className="w-full flex flex-col bg-[#FAF9F6] selection:bg-[#00D285] selection:text-[#041510]">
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
            Straightforward website packages, individual digital presence services, and optional
            monthly support — tailored for businesses at any stage. One year of domain and hosting
            included in every website package.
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

            <button
              type="button"
              onClick={() => onNavigate("/start-a-project?bundle=Custom")}
              className="inline-flex items-center gap-2 py-3.5 px-5 rounded-lg font-mono text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#06211A] hover:bg-[#092C22] text-[#E8F7EE] border border-[#00D285]/30 hover:border-[#00D285]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Request Custom Quote</span>
              <ArrowRight size={14} className="text-[#00D285]" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. WEBSITE PACKAGES GRID */}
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
              01 / Website Packages
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#041510]">
              Choose Your Website Package
            </h2>
          </div>
          <div className="text-xs font-mono text-[#0A241D]/70">
            50% advance to start · Remaining 50% before handover
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-5 items-stretch">
          {pricingPlans.map((pkg, idx) => (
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

      {/* 3. COMPARE PLANS TABLE */}
      <section className="py-10 sm:py-16 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
          className="bg-white rounded-2xl p-4 sm:p-8 md:p-10 border border-[#00D285]/20 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8 pb-4 border-b border-[#00D285]/15">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-5 bg-[#0E744D]/60" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#0E744D]">
                  02 / Compare Packages
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#041510] tracking-tight">
                Side-by-Side Package Comparison
              </h3>
              <p className="text-xs sm:text-sm text-[#0A241D]/75 font-sans max-w-2xl">
                Compare included deliverables across our five website packages. Optional maintenance
                and custom integrations are quoted separately.
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-md bg-[#00D285]/10 border border-[#00D285]/20 px-3 py-1 text-xs font-mono font-bold text-[#0E744D] md:hidden select-none">
              <span>← Swipe to compare all 5 plans →</span>
            </div>
          </div>

          <div className="w-full max-w-full overflow-x-auto overscroll-x-contain touch-pan-x rounded-xl pb-2">
            <table className="w-full text-left text-xs font-mono min-w-[900px] border-collapse">
              <thead>
                <tr className="border-b border-[#00D285]/20 text-[#041510] uppercase">
                  <th className="py-4 px-3 sm:px-4 font-bold w-[22%] min-w-[180px] align-bottom">
                    <span className="text-[11px] text-[#0A241D]/60 block font-semibold">
                      PACKAGE COMPARISON
                    </span>
                    <span className="text-sm font-bold text-[#041510]">Included Feature</span>
                  </th>

                  <th className="py-4 px-3 sm:px-4 text-center w-[15%] min-w-[130px] align-bottom">
                    <span className="text-[10px] text-[#0A241D]/60 block">1 FOCUSED PAGE</span>
                    <div className="font-display font-bold text-sm sm:text-base text-[#041510]">
                      Landing Page
                    </div>
                    <div className="mt-1 font-bold text-base text-[#041510] tabular-nums">
                      ₹2,999
                    </div>
                  </th>

                  <th className="py-4 px-3 sm:px-4 text-center w-[15%] min-w-[130px] align-bottom">
                    <span className="text-[10px] text-[#0A241D]/60 block">UP TO 5 PAGES</span>
                    <div className="font-display font-bold text-sm sm:text-base text-[#041510]">
                      Starter Website
                    </div>
                    <div className="mt-1 font-bold text-base text-[#041510] tabular-nums">
                      ₹4,999
                    </div>
                  </th>

                  <th className="py-4 px-3 sm:px-4 text-center w-[17%] min-w-[145px] bg-[#06211A] text-white rounded-t-xl border-t-2 border-x-2 border-[#00D285] align-bottom">
                    <span className="inline-block text-[9px] font-bold text-[#041510] bg-[#00D285] px-2 py-0.5 rounded mb-1">
                      MAIN LAUNCH PACKAGE
                    </span>
                    <div className="font-display font-extrabold text-sm sm:text-base text-white">
                      Online Presence
                    </div>
                    <div className="mt-1 font-extrabold text-base text-[#00D285] tabular-nums">
                      ₹5,999
                    </div>
                  </th>

                  <th className="py-4 px-3 sm:px-4 text-center w-[15%] min-w-[130px] align-bottom">
                    <span className="text-[10px] text-[#0A241D]/60 block">8–10 PAGES</span>
                    <div className="font-display font-bold text-sm sm:text-base text-[#041510]">
                      Business Growth
                    </div>
                    <div className="mt-1 font-bold text-base text-[#041510] tabular-nums">
                      ₹7,999
                    </div>
                  </th>

                  <th className="py-4 px-3 sm:px-4 text-center w-[16%] min-w-[130px] align-bottom">
                    <span className="text-[10px] text-[#0A241D]/60 block">CUSTOM SCOPE</span>
                    <div className="font-display font-bold text-sm sm:text-base text-[#041510]">
                      Advanced Growth
                    </div>
                    <div className="mt-1 font-bold text-base text-[#041510] tabular-nums">
                      ₹11,999+
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#00D285]/10 font-mono text-xs">
                {comparisonTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#F4FAF6] transition-colors">
                    <td className="py-3 px-3 sm:px-4 font-medium text-[#041510] leading-snug">
                      {row.feature}
                    </td>

                    <td className="py-3 px-3 sm:px-4 text-center text-[#0A241D]/80">
                      {typeof row.landingPage === "boolean" ? (
                        row.landingPage ? (
                          <div className="flex justify-center">
                            <span className="h-5 w-5 rounded-md bg-[#00D285]/15 text-[#0E744D] flex items-center justify-center">
                              <Check size={13} strokeWidth={3} />
                            </span>
                          </div>
                        ) : (
                          <span className="text-[#0A241D]/30 font-bold">—</span>
                        )
                      ) : (
                        <span className="font-semibold text-[#041510]">{row.landingPage}</span>
                      )}
                    </td>

                    <td className="py-3 px-3 sm:px-4 text-center text-[#0A241D]/80">
                      {typeof row.starter === "boolean" ? (
                        row.starter ? (
                          <div className="flex justify-center">
                            <span className="h-5 w-5 rounded-md bg-[#00D285]/15 text-[#0E744D] flex items-center justify-center">
                              <Check size={13} strokeWidth={3} />
                            </span>
                          </div>
                        ) : (
                          <span className="text-[#0A241D]/30 font-bold">—</span>
                        )
                      ) : (
                        <span className="font-semibold text-[#041510]">{row.starter}</span>
                      )}
                    </td>

                    <td className="py-3 px-3 sm:px-4 text-center bg-[#06211A] text-white border-x-2 border-[#00D285]/80 font-semibold">
                      {typeof row.onlinePresence === "boolean" ? (
                        row.onlinePresence ? (
                          <div className="flex justify-center">
                            <span className="h-5 w-5 rounded-md bg-[#00D285] text-[#041510] flex items-center justify-center">
                              <Check size={13} strokeWidth={3.5} />
                            </span>
                          </div>
                        ) : (
                          <span className="text-white/30 font-bold">—</span>
                        )
                      ) : (
                        <span className="text-[#00D285] font-bold">{row.onlinePresence}</span>
                      )}
                    </td>

                    <td className="py-3 px-3 sm:px-4 text-center text-[#0A241D]/80">
                      {typeof row.businessGrowth === "boolean" ? (
                        row.businessGrowth ? (
                          <div className="flex justify-center">
                            <span className="h-5 w-5 rounded-md bg-[#00D285]/15 text-[#0E744D] flex items-center justify-center">
                              <Check size={13} strokeWidth={3} />
                            </span>
                          </div>
                        ) : (
                          <span className="text-[#0A241D]/30 font-bold">—</span>
                        )
                      ) : (
                        <span className="font-semibold text-[#041510]">{row.businessGrowth}</span>
                      )}
                    </td>

                    <td className="py-3 px-3 sm:px-4 text-center text-[#0A241D]/80">
                      {typeof row.advancedGrowth === "boolean" ? (
                        row.advancedGrowth ? (
                          <div className="flex justify-center">
                            <span className="h-5 w-5 rounded-md bg-[#00D285]/15 text-[#0E744D] flex items-center justify-center">
                              <Check size={13} strokeWidth={3} />
                            </span>
                          </div>
                        ) : (
                          <span className="text-[#0A241D]/30 font-bold">—</span>
                        )
                      ) : (
                        <span className="font-semibold text-[#041510]">{row.advancedGrowth}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>

              <tfoot>
                <tr className="border-t-2 border-[#00D285]/20">
                  <td className="py-4 px-3 sm:px-4 text-xs font-mono text-[#0A241D]/65 font-medium">
                    Select package to enquire
                  </td>

                  <td className="py-4 px-2 text-center">
                    <button
                      type="button"
                      onClick={() => handleSelectPlan("Professional Landing Page", "₹2,999")}
                      className="w-full py-2 px-2.5 rounded-lg font-mono text-[11px] font-bold uppercase bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                    >
                      Select
                    </button>
                  </td>

                  <td className="py-4 px-2 text-center">
                    <button
                      type="button"
                      onClick={() => handleSelectPlan("Starter Website Plan", "₹4,999")}
                      className="w-full py-2 px-2.5 rounded-lg font-mono text-[11px] font-bold uppercase bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                    >
                      Select
                    </button>
                  </td>

                  <td className="py-4 px-2 text-center bg-[#06211A] border-x-2 border-b-2 border-[#00D285] rounded-b-xl">
                    <button
                      type="button"
                      onClick={() => handleSelectPlan("Online Presence Package", "₹5,999")}
                      className="w-full py-2.5 px-3 rounded-lg font-mono text-[11px] font-bold uppercase bg-[#00D285] text-[#041510] hover:bg-[#00e599] transition-colors cursor-pointer"
                    >
                      Select Launch Pack
                    </button>
                  </td>

                  <td className="py-4 px-2 text-center">
                    <button
                      type="button"
                      onClick={() => handleSelectPlan("Business Growth Plan", "₹7,999")}
                      className="w-full py-2 px-2.5 rounded-lg font-mono text-[11px] font-bold uppercase bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                    >
                      Select
                    </button>
                  </td>

                  <td className="py-4 px-2 text-center">
                    <button
                      type="button"
                      onClick={() => handleSelectPlan("Advanced Growth Plan", "₹11,999+")}
                      className="w-full py-2 px-2.5 rounded-lg font-mono text-[11px] font-bold uppercase bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                    >
                      Custom Quote
                    </button>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </motion.div>
      </section>

      {/* 4. INDIVIDUAL SERVICES & PRICING */}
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
                03 / Individual Services &amp; Pricing
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold uppercase text-[#041510] tracking-tight">
              Standalone Services &amp; Rates
            </h2>
            <p className="text-xs sm:text-sm md:text-base font-sans text-[#0A241D]/75 max-w-2xl">
              Need a single landing page, Google Business Profile setup, review QR system, or
              bespoke software quote? Book individual services directly.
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
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleQuoteContact(item.name)}
                    className="px-3.5 py-2 rounded-lg font-mono text-[11px] font-bold uppercase tracking-wider bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                  >
                    Enquire
                  </motion.button>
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

      {/* 5. MONTHLY MAINTENANCE PLANS */}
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
              04 / Monthly Maintenance Plans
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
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
                <button
                  type="button"
                  onClick={() => handleQuoteContact(`${plan.name} (${plan.price}/month)`)}
                  className="flex-1 py-2.5 px-4 rounded-lg font-mono text-xs font-bold uppercase tracking-wider bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510] transition-colors cursor-pointer"
                >
                  Enquire
                </button>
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

      {/* 6. PRICING & BUSINESS POLICIES */}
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
                  05 / Pricing &amp; Business Policies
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
              <h4 className="font-display font-bold text-lg sm:text-xl text-white">
                Need Custom Business Systems, Booking Engines, or CRM Dashboards?
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-[#A4CBB7] max-w-2xl font-sans leading-relaxed">
              Advanced features, integrations, and custom dashboards are subject to feasibility,
              agreed development scope, and separate custom quotation. Advertising budget is always
              separate from service fees.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 justify-center">
            <button
              type="button"
              onClick={() => onNavigate("/start-a-project?bundle=Custom")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider text-[#041510] bg-[#00D285] hover:bg-[#00e599] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request Custom Quote</span>
              <ArrowRight size={14} />
            </button>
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
