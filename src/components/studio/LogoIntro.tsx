import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import logo from "@/assets/opt/zivdev_main_logo.webp";

interface LogoIntroProps {
  onComplete?: () => void;
}

export function LogoIntro({ onComplete }: LogoIntroProps) {
  const [isVisible, setIsVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Check if animation already ran in this session
    const hasSeenIntro = sessionStorage.getItem("zivdev_intro_seen");
    if (hasSeenIntro) {
      setIsVisible(false);
      onComplete?.();
      return;
    }

    // Complete quickly so first content paints promptly while preserving intro feel
    const timeout = setTimeout(
      () => {
        setIsVisible(false);
        sessionStorage.setItem("zivdev_intro_seen", "true");
        onComplete?.();
      },
      shouldReduceMotion ? 300 : 850,
    );

    return () => clearTimeout(timeout);
  }, [onComplete, shouldReduceMotion]);

  const handleSkip = () => {
    setIsVisible(false);
    sessionStorage.setItem("zivdev_intro_seen", "true");
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="logo-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const } }}
          onClick={handleSkip}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#FAF9F6] select-none cursor-pointer overflow-hidden"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
            }}
            className="relative flex flex-col sm:flex-row items-center gap-4 sm:gap-5 px-6 text-center sm:text-left"
          >
            {/* 1. ZIVDEV Logo Mark reveals first */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
              className="relative h-16 w-16 sm:h-20 sm:w-20 rounded-xl bg-[#041510] flex items-center justify-center shadow-sm border border-[#00D285]/30 p-2.5"
            >
              <img src={logo} alt="ZIVDEV" className="w-full h-full object-contain" />
            </motion.div>

            {/* Typography Stagger */}
            <div className="flex flex-col">
              {/* 2. "ZIVDEV" reveals */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
                className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight uppercase text-[#041510] leading-none"
              >
                ZIVDEV
              </motion.div>

              {/* 3. "STUDIO & SYSTEMS" follows */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.38, ease: [0.16, 1, 0.3, 1] as const }}
                className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.38em] text-[#0E744D] mt-1"
              >
                STUDIO & SYSTEMS
              </motion.div>
            </div>
          </motion.div>

          {/* Skip hint */}
          <div className="absolute bottom-8 font-mono text-[0.6875rem] uppercase tracking-widest text-[#235347]/50">
            Click anywhere to enter
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
