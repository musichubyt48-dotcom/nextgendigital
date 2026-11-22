import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Phone, MessageCircle, Instagram } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import logo from "@/assets/images/zivdev_main_logo.png";

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const navLinks = [
  { label: "HOME", path: "/" },
  { label: "ABOUT", path: "/about" },
  { label: "SERVICES", path: "/services" },
  { label: "WORK", path: "/work" },
  { label: "PRICING", path: "/pricing" },
  { label: "CONTACT", path: "/contact" },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const cleanCurrentPath = currentPath.split("?")[0].split("#")[0] || "/";

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <>
      {/* Centered Floating Capsule Navigation Bar */}
      <header className="fixed top-3.5 sm:top-5 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none flex justify-center">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 280, damping: 26 }}
          className={`pointer-events-auto relative w-full max-w-5xl rounded-full p-1.5 sm:p-2 backdrop-blur-xl transition-all duration-300 flex items-center justify-between gap-2 sm:gap-4 ${
            isScrolled
              ? "bg-[#041510]/94 border border-[#00D285]/45 shadow-[0_18px_46px_rgba(4,21,16,0.58),inset_0_1px_0_rgba(255,255,255,0.08)]"
              : "bg-[#06211A]/90 border border-[#00D285]/28 shadow-[0_14px_38px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]"
          }`}
        >
          {/* Left Circular ZIVDEV Brand Emblem */}
          <motion.button
            type="button"
            onClick={() => handleLinkClick("/")}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="flex items-center gap-2.5 pl-0.5 pr-2 sm:pr-3 rounded-full text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D285] cursor-pointer shrink-0"
            aria-label="ZIVDEV Home"
          >
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { rotate: -6 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-[#FAF9F6] border border-[#00D285]/35 p-1.5 flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.28)] shrink-0"
            >
              <img src={logo} alt="ZIVDEV Logo" className="h-full w-full object-contain" />
            </motion.div>

            <span className="font-display font-extrabold tracking-tight text-sm sm:text-base text-white uppercase sm:hidden lg:inline-block">
              ZIVDEV
            </span>
          </motion.button>

          {/* Center Desktop Navigation Links with Shared Glide Pill */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredPath(null)}
            className="hidden md:flex items-center gap-0.5 lg:gap-1"
          >
            {navLinks.map((link) => {
              const isActive =
                cleanCurrentPath === link.path ||
                (link.path === "/work" && cleanCurrentPath.startsWith("/work"));
              const isHovered = hoveredPath === link.path;

              return (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => handleLinkClick(link.path)}
                  onMouseEnter={() => setHoveredPath(link.path)}
                  className={`relative px-3.5 lg:px-4 py-2 rounded-full text-[11px] lg:text-xs font-mono uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D285] ${
                    isActive
                      ? "text-[#00D285] font-bold"
                      : "text-white/80 hover:text-white font-medium"
                  }`}
                >
                  {/* Animated Hover Backdrop Pill */}
                  {isHovered && (
                    <motion.span
                      layoutId="navbarHoverPill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#00D285]/14 border border-[#00D285]/30 -z-10"
                      aria-hidden="true"
                    />
                  )}

                  {/* Subtle Active Route Capsule Indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="navbarActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#00D285]/12 border border-[#00D285]/40 -z-20"
                      aria-hidden="true"
                    />
                  )}

                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {isActive && (
                      <motion.span
                        layoutId="navbarActiveDot"
                        className="h-1.5 w-1.5 rounded-full bg-[#00D285]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{link.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right High-Contrast Pill CTA Button */}
          <div className="hidden md:flex items-center shrink-0">
            <motion.button
              type="button"
              onClick={() => handleLinkClick("/start-a-project")}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="group relative overflow-hidden rounded-full px-5 lg:px-6 py-2.5 sm:py-3 bg-[#FAF9F6] hover:bg-[#00D285] text-[#041510] font-mono text-[11px] lg:text-xs font-bold uppercase tracking-wider shadow-[0_4px_18px_rgba(0,210,133,0.22)] transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              {/* Specular Gloss Sheen on Hover */}
              {!shouldReduceMotion && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/55 to-transparent"
                />
              )}
              <span className="relative z-10">START A PROJECT</span>
              <ArrowRight
                size={13}
                className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </motion.button>
          </div>

          {/* Mobile Menu Trigger Pill */}
          <motion.button
            type="button"
            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden h-9 w-9 rounded-full bg-[#00D285] text-[#041510] flex items-center justify-center shadow-sm cursor-pointer shrink-0"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.button>
        </motion.div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 md:hidden bg-[#041510] pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto text-white"
          >
            <div className="space-y-6 pt-4">
              <span className="font-mono text-[0.6875rem] uppercase tracking-widest text-[#00D285]/85 block">
                Menu Navigation
              </span>
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link, idx) => {
                  const isActive =
                    cleanCurrentPath === link.path ||
                    (link.path === "/work" && cleanCurrentPath.startsWith("/work"));
                  return (
                    <motion.button
                      key={link.path}
                      type="button"
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.22 }}
                      onClick={() => handleLinkClick(link.path)}
                      className={`text-left font-display text-2xl font-bold uppercase tracking-tight flex items-center justify-between py-2.5 border-b border-[#00D285]/15 cursor-pointer ${
                        isActive ? "text-[#00D285]" : "text-white/90"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight size={18} className="text-[#00D285]" />
                    </motion.button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-8 space-y-4 border-t border-[#00D285]/15">
              <button
                type="button"
                onClick={() => handleLinkClick("/start-a-project")}
                className="w-full py-4 rounded-full font-mono text-sm font-bold tracking-wider uppercase bg-[#00D285] text-[#041510] hover:bg-[#00e599] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>START A PROJECT</span>
                <ArrowRight size={16} />
              </button>

              <div className="grid grid-cols-3 gap-2 pt-2">
                <a
                  href="https://wa.me/918509332038?text=Hello%20ZIVDEV,%20I%20would%20like%20to%20discuss%20a%20website%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-full border border-[#00D285]/30 text-xs font-mono font-medium text-[#E8F7EE] bg-[#06211a] hover:bg-[#00D285] hover:text-[#041510] transition-colors"
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://www.instagram.com/zivdevofficial?stkn=dDVtNHN6OGVrbHZ4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-full border border-[#00D285]/30 text-xs font-mono font-medium text-[#E8F7EE] bg-[#06211a] hover:bg-[#00D285] hover:text-[#041510] transition-colors"
                >
                  <Instagram size={13} />
                  <span>Instagram</span>
                </a>
                <a
                  href="tel:+918509332038"
                  className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-full border border-[#00D285]/30 text-xs font-mono font-medium text-[#E8F7EE] bg-[#06211a] hover:bg-[#00D285] hover:text-[#041510] transition-colors"
                >
                  <Phone size={13} />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
