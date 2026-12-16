import { useRef, useState, ReactNode, MouseEvent } from "react";
import { motion, useReducedMotion } from "motion/react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: (e?: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  variant?: "primary" | "secondary" | "lime" | "outline-teal";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  href?: string;
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  variant = "primary",
  type = "button",
  disabled = false,
  href,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const activeEl = href ? anchorRef.current : buttonRef.current;
    if (shouldReduceMotion || disabled || !activeEl) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = activeEl.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Subtle magnetic strength (~3-4px pull)
    const distanceX = (clientX - centerX) * 0.22;
    const distanceY = (clientY - centerY) * 0.22;
    setPosition({ x: distanceX, y: distanceY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        // Forest green #235347 with white text, hovering to deep green #163832
        return "bg-[#235347] text-[#FFFFFF] hover:bg-[#163832] shadow-sm hover:shadow-md border border-transparent";
      case "lime":
        // Light mint background with deep green text, hovering to forest green
        return "bg-[#DAF1DE] text-[#163832] hover:bg-[#235347] hover:text-[#FFFFFF] shadow-sm hover:shadow-md border border-[#8EB69B]/50";
      case "secondary":
        return "bg-[#DAF1DE] text-[#163832] border border-[#8EB69B] hover:border-[#235347] hover:bg-[#235347] hover:text-[#FFFFFF]";
      case "outline-teal":
        return "bg-transparent text-[#163832] border-2 border-[#235347] hover:bg-[#235347] hover:text-[#FFFFFF]";
      default:
        return "bg-[#235347] text-[#FFFFFF]";
    }
  };

  const sharedClassName = `relative inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${getVariantStyles()} ${className}`;

  const sharedMotionProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: {
      x: shouldReduceMotion ? 0 : position.x,
      y: shouldReduceMotion ? 0 : position.y,
    },
    transition: {
      type: "spring" as const,
      stiffness: 220,
      damping: 18,
      mass: 0.1,
    },
  };

  if (href) {
    return (
      <motion.a
        ref={anchorRef}
        href={href}
        onClick={(e) => onClick?.(e)}
        className={sharedClassName}
        {...sharedMotionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      disabled={disabled}
      onClick={(e) => onClick?.(e)}
      className={sharedClassName}
      {...sharedMotionProps}
    >
      {children}
    </motion.button>
  );
}
