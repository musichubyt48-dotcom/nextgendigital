import { Check, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PricingPlan } from "@/lib/studioCatalog";

interface PricingCard3DProps {
  plan: PricingPlan;
  onSelect: (planName: string, price: string) => void;
  compact?: boolean;
  titleTag?: "h3" | "h4";
}

export function PricingCard3D({
  plan,
  onSelect,
  compact = false,
  titleTag = "h3",
}: PricingCard3DProps) {
  const isFeatured = Boolean(plan.isFeatured);
  const shouldReduceMotion = useReducedMotion();
  const TitleHeading = titleTag;

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className={`relative rounded-2xl transition-colors duration-200 flex flex-col justify-between w-full ${
        compact ? "p-5" : "p-6 sm:p-7"
      } ${
        isFeatured
          ? "bg-[#06211A] text-[#E8F7EE] border-2 border-[#00D285] shadow-md hover:shadow-[0_18px_36px_rgba(4,21,16,0.22)]"
          : "bg-white text-[#0A241D] border border-[#00D285]/20 shadow-sm hover:border-[#00D285]/55 hover:shadow-md"
      }`}
    >
      {/* Card Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <span
            className={`font-mono text-[10.5px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-md ${
              isFeatured
                ? "bg-[#00D285]/15 text-[#00D285] border border-[#00D285]/30"
                : "bg-[#00D285]/10 text-[#041510] border border-[#00D285]/20"
            }`}
          >
            {plan.name}
          </span>

          {isFeatured && plan.badge && (
            <span className="inline-flex items-center font-mono text-[10px] uppercase tracking-wider text-[#041510] bg-[#00D285] px-2.5 py-0.5 rounded-md font-bold">
              {plan.badge}
            </span>
          )}

          {!isFeatured && plan.badge && (
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#0A241D]/65 border border-[#00D285]/20 px-2 py-0.5 rounded-md">
              {plan.badge}
            </span>
          )}
        </div>

        {/* Price Block */}
        <div>
          <div className="flex items-baseline gap-2 flex-wrap">
            <span
              className={`font-display font-extrabold text-3xl sm:text-3xl xl:text-[1.85rem] tracking-tight leading-none tabular-nums ${
                isFeatured ? "text-white" : "text-[#041510]"
              }`}
            >
              {plan.price}
            </span>
          </div>

          {plan.priceNote && (
            <p
              className={`font-mono text-[11px] font-semibold mt-1.5 ${
                isFeatured ? "text-[#00D285]" : "text-[#0E744D]"
              }`}
            >
              {plan.priceNote}
            </p>
          )}

          {plan.title && (
            <TitleHeading
              className={`font-display font-bold text-base sm:text-lg leading-snug mt-3 ${
                isFeatured ? "text-white" : "text-[#041510]"
              }`}
            >
              {plan.title}
            </TitleHeading>
          )}

          <p
            className={`font-sans text-xs sm:text-[13px] mt-2 leading-relaxed ${
              isFeatured ? "text-[#A4CBB7]" : "text-[#0A241D]/75"
            }`}
          >
            {plan.idealFor}
          </p>
        </div>

        {/* Scope Checklist */}
        <div
          className={`pt-4 space-y-2.5 border-t ${
            isFeatured ? "border-[#00D285]/20" : "border-[#00D285]/15"
          }`}
        >
          <span
            className={`font-mono text-[11px] uppercase tracking-widest block font-bold ${
              isFeatured ? "text-[#00D285]" : "text-[#041510]"
            }`}
          >
            Included Features
          </span>
          <ul className="space-y-2">
            {plan.features.map((item, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -6 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.03, duration: 0.28 }}
                className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug"
              >
                <span
                  className={`h-4 w-4 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                    isFeatured ? "bg-[#00D285] text-[#041510]" : "bg-[#00D285]/20 text-[#0E744D]"
                  }`}
                >
                  <Check size={11} strokeWidth={3} />
                </span>
                <span className={isFeatured ? "text-[#E8F7EE]" : "text-[#0A241D]/85"}>{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA Button */}
      <div
        className={`pt-5 mt-6 border-t ${
          isFeatured ? "border-[#00D285]/20" : "border-[#00D285]/15"
        }`}
      >
        <motion.a
          href={`/start-a-project?bundle=${encodeURIComponent(plan.name)}`}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
          onClick={(e) => {
            e.preventDefault();
            onSelect(plan.name, plan.price);
          }}
          className={`group w-full py-3.5 px-5 rounded-lg font-mono text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer ${
            isFeatured
              ? "bg-[#00D285] text-[#041510] hover:bg-[#00e599]"
              : "bg-[#06211A] text-white hover:bg-[#00D285] hover:text-[#041510]"
          }`}
        >
          <span>{plan.ctaText}</span>
          <ArrowRight
            size={14}
            className="transition-transform duration-200 ease-out group-hover:translate-x-1"
          />
        </motion.a>
        <div
          className={`text-center font-mono text-[10px] mt-2 leading-snug ${
            isFeatured ? "text-[#E8F7EE]/70" : "text-[#0A241D]/60"
          }`}
        >
          {plan.footnote || "1-Year Domain & Hosting Included · 50% Advance"}
        </div>
      </div>
    </motion.div>
  );
}

export default PricingCard3D;
