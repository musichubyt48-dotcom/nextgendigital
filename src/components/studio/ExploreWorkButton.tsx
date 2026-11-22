import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

interface ExploreWorkButtonProps extends HTMLMotionProps<"button"> {
  onClick?: () => void;
  className?: string;
  label?: string;
}

export function ExploreWorkButton({
  onClick,
  className = "",
  label = "EXPLORE OUR WORK",
  ...props
}: ExploreWorkButtonProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={shouldReduceMotion ? {} : { y: -1 }}
      whileTap={shouldReduceMotion ? {} : { scale: 0.99 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-lg font-mono text-xs sm:text-sm font-bold tracking-wider uppercase cursor-pointer select-none bg-[#235347] text-[#FFFFFF] border border-[#235347] hover:bg-[#163832] hover:border-[#163832] transition-colors duration-200 ${className}`}
      {...props}
    >
      <span className="relative z-10 transition-colors duration-200">{label}</span>
      <ArrowRight
        size={16}
        className="relative z-10 transition-transform duration-200 ease-out group-hover:translate-x-1"
      />
    </motion.button>
  );
}

export default ExploreWorkButton;
