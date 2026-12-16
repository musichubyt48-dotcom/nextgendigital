import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FaqSectionProps {
  onContactClick?: () => void;
}

export function FaqSection({ onContactClick }: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "How much do website plans and online business packages cost?",
      a: "Our standalone Website Development plans are Professional Landing Page (₹2,999), Starter Website Plan (₹4,999), E-commerce Website (₹9,999), Business Website Plan (₹10,999), and Advanced Website Plan (₹15,999+). Our Online Business Packages combining website development with digital business services are Online Presence Package (₹5,999 — Starter Website Plan + Google Business Profile optimization + WhatsApp, Instagram, Facebook & Google Maps setup), Business Growth Package (₹12,999 — 9–10 page Business Website + Google Business Profile optimization + digital Google Review QR code & review link setup), and Advanced Growth Package (₹19,999 — everything in Business Growth plus advanced customization and business systems).",
    },
    {
      q: "Do you offer individual services without a full package?",
      a: "Yes. Standalone services include Google Review QR System (₹499, digital setup), Google Business Profile Setup (₹999), Google Business Profile Optimization (₹1,499), Professional Landing Page (₹2,999), Starter Website Plan (₹4,999), E-commerce Website (₹9,999), Business Website Plan (₹10,999), Advanced Website Plan (₹15,999+), and Custom Business Systems (Custom Quote).",
    },
    {
      q: "Is domain and hosting included?",
      a: "Yes. One year of domain and hosting is included in our stated website packages. Renewal after the included one-year period is charged separately.",
    },
    {
      q: "What are your payment terms?",
      a: "We follow a clear milestone policy: 50% advance payment to begin a project, and the remaining 50% prior to deployment and handover. Extra features outside the agreed scope are charged separately.",
    },
    {
      q: "Is monthly maintenance included automatically?",
      a: "No. Maintenance is not automatically included in website packages and is completely optional. If needed, we offer Basic Maintenance (₹499/month), Business Maintenance (₹999/month), and Advanced Maintenance (₹1,499+/month) based on the selected plan and agreement.",
    },
    {
      q: "Can you build custom booking, CRM, or industry solutions?",
      a: "Yes. We build custom solutions for hospitality & hotels, travel agencies, salons & beauty businesses, as well as CRM, enquiry tracking, and workflow automation systems. Advanced features, integrations, and dashboards are subject to feasibility, agreed development scope, and separate quotation.",
    },
    {
      q: "Are advertising budgets or guaranteed leads included?",
      a: "No. While we provide Digital Advertising & Campaign Support as a service, any advertising budget paid to ad platforms is always separate from our service fees. We also make no guaranteed sales or leads claims.",
    },
  ];

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="py-14 sm:py-20 md:py-28 bg-[#FAF9F6] border-t border-[#00D285]/15 relative"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-3 sm:space-y-4 pb-8 sm:pb-12 border-b border-[#00D285]/15">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-6 bg-[#0E744D]/50" />
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#0E744D] font-semibold">
              07 / Common Queries
            </span>
            <span className="h-px w-6 bg-[#0E744D]/50" />
          </div>
          <h2 className="text-fluid-section font-display font-bold uppercase text-[#041510] tracking-tight">
            Frequently Asked <br />
            <span className="underline decoration-[#00D285] decoration-4 underline-offset-8">
              Questions.
            </span>
          </h2>
          <p className="text-sm sm:text-base font-sans text-[#0A241D]/75 max-w-lg mx-auto">
            Honest answers about costs, timelines, hosting, code ownership, and technical scope.
          </p>
        </div>

        {/* Accordion List */}
        <div className="mt-10 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border transition-colors duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-white border-[#00D285]/40 shadow-sm"
                    : "bg-[#F8FAF9] border-[#00D285]/15 hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full py-4 px-4 sm:py-5 sm:px-7 flex items-center justify-between text-left gap-3 sm:gap-4 focus:outline-none cursor-pointer"
                >
                  <span className="font-display font-bold text-sm sm:text-lg text-[#041510] tracking-tight leading-snug">
                    {faq.q}
                  </span>
                  <span
                    className={`h-8 w-8 rounded-lg border border-[#00D285]/20 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-[#00D285] text-[#041510]" : "text-[#0A241D]/60"
                    }`}
                  >
                    <ChevronDown size={16} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] as const }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-7 pb-5 pt-3 text-xs sm:text-base text-[#0A241D]/85 leading-relaxed border-t border-[#00D285]/15">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Contact reassurance */}
        {onContactClick && (
          <div className="mt-12 text-center text-xs font-mono text-[#0A241D]/70">
            Have a different question?{" "}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onContactClick();
              }}
              className="text-[#041510] font-bold underline underline-offset-4 hover:text-[#0E744D] cursor-pointer transition-colors"
            >
              Ask our studio directly →
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default FaqSection;
