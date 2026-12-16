import { type MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

interface ExploreWorkButtonProps {
  onClick?: (e?: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  className?: string;
  label?: string;
  href?: string;
}

export function ExploreWorkButton({
  onClick,
  className = "",
  label = "EXPLORE OUR WORK",
  href,
}: ExploreWorkButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const sharedClass = `group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-lg font-mono text-xs sm:text-sm font-bold tracking-wider uppercase cursor-pointer select-none bg-[#235347] text-[#FFFFFF] border border-[#235347] hover:bg-[#163832] hover:border-[#163832] transition-colors duration-200 ${className}`;

  const content = (
    <>
      <span className="relative z-10 transition-colors duration-200">{label}</span>
      <ArrowRight
        size={16}
        className="relative z-10 transition-transform duration-200 ease-out group-hover:translate-x-1"
      />
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={(e) => onClick?.(e)}
        whileHover={shouldReduceMotion ? {} : { y: -1 }}
        whileTap={shouldReduceMotion ? {} : { scale: 0.99 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={sharedClass}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={(e) => onClick?.(e)}
      whileHover={shouldReduceMotion ? {} : { y: -1 }}
      whileTap={shouldReduceMotion ? {} : { scale: 0.99 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={sharedClass}
    >
      {content}
    </motion.button>
  );
}

export default ExploreWorkButton;
