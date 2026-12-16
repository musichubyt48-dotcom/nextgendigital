import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowRight, Phone, MessageCircle, Instagram } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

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
  const [isVisible, setIsVisible] = useState(true);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollYRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);
    setIsVisible(true);
  }, [currentPath]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      setIsScrolled(currentScrollY > 24);

      if (mobileMenuOpen || currentScrollY < 72) {
        setIsVisible(true);
        lastScrollYRef.current = currentScrollY;
        return;
      }

      const delta = currentScrollY - lastScrollYRef.current;
      if (delta > 6) {
        setIsVisible(false);
        lastScrollYRef.current = currentScrollY;
      } else if (delta < -6) {
        setIsVisible(true);
        lastScrollYRef.current = currentScrollY;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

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
  const isNavVisible = isVisible || mobileMenuOpen;

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    setIsVisible(true);
    onNavigate(path);
  };

  return (
    <>
      {/* Centered Floating White Capsule Navigation Bar */}
      <header className="fixed top-3.5 sm:top-5 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none flex justify-center">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -24, scale: 0.97 }}
          animate={
            isNavVisible
              ? { opacity: 1, y: 0, scale: 1 }
              : shouldReduceMotion
                ? { opacity: 0, y: 0, scale: 1 }
                : { opacity: 0, y: -110, scale: 0.97 }
          }
          transition={
            shouldReduceMotion ? { duration: 0.15 } : { duration: 0.34, ease: [0.16, 1, 0.3, 1] }
          }
          aria-hidden={!isNavVisible}
          className={`relative w-full max-w-5xl rounded-full p-1.5 sm:p-2 backdrop-blur-xl transition-colors duration-300 flex items-center justify-between gap-2 sm:gap-4 ${
            isNavVisible ? "pointer-events-auto" : "pointer-events-none"
          } ${
            isScrolled
              ? "bg-white/95 border border-[#041510]/15 shadow-[0_18px_46px_rgba(4,21,16,0.22),inset_0_1px_0_rgba(255,255,255,0.95)]"
              : "bg-white/98 border border-[#041510]/10 shadow-[0_14px_38px_rgba(4,21,16,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]"
          }`}
        >
          {/* Left ZivDev Full Horizontal Brand Lockup */}
          <motion.a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("/");
            }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className="flex items-center pl-2.5 sm:pl-3.5 pr-1 sm:pr-2 rounded-full text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D285] cursor-pointer shrink-0"
            aria-label="ZIVDEV Home"
          >
            <div className="h-9 sm:h-10 overflow-hidden flex items-center justify-start">
              <img
                src="/assets/opt/zivdev_logo_with_text.webp"
                alt="ZIVDEV Website Development Studio"
                width={180}
                height={66}
                decoding="async"
                className="h-[58px] sm:h-[66px] w-auto max-w-none object-contain mix-blend-multiply select-none"
              />
            </div>
          </motion.a>

          {/* Center Desktop Navigation Links with Shared Glide Pill */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredPath(null)}
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {navLinks.map((link) => {
              const isActive =
                cleanCurrentPath === link.path ||
                (link.path === "/work" && cleanCurrentPath.startsWith("/work"));
              const isHovered = hoveredPath === link.path;

              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.path);
                  }}
                  onMouseEnter={() => setHoveredPath(link.path)}
                  className={`relative px-3.5 xl:px-4 py-2 rounded-full text-[11px] xl:text-xs font-mono uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D285] ${
                    isActive
                      ? "text-[#064E3B] font-bold"
                      : "text-[#0A241D]/75 hover:text-[#041510] font-medium"
                  }`}
                >
                  {/* Animated Hover Backdrop Pill */}
                  {isHovered && (
                    <motion.span
                      layoutId="navbarHoverPill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#00D285]/14 border border-[#00D285]/35 -z-10"
                      aria-hidden="true"
                    />
                  )}

                  {/* Subtle Active Route Capsule Indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="navbarActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#00D285]/16 border border-[#00D285]/45 -z-20"
                      aria-hidden="true"
                    />
                  )}

                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {isActive && (
                      <motion.span
                        layoutId="navbarActiveDot"
                        className="h-1.5 w-1.5 rounded-full bg-[#059669]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{link.label}</span>
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right High-Contrast Pill CTA Button */}
          <div className="hidden lg:flex items-center shrink-0">
            <motion.a
              href="/start-a-project"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("/start-a-project");
              }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="group relative overflow-hidden rounded-full px-5 xl:px-6 py-2.5 sm:py-3 bg-[#041510] hover:bg-[#064E3B] text-white font-mono text-[11px] xl:text-xs font-bold uppercase tracking-wider shadow-[0_6px_18px_rgba(4,21,16,0.22)] transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              {/* Specular Gloss Sheen on Hover */}
              {!shouldReduceMotion && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
              )}
              <span className="relative z-10">START A PROJECT</span>
              <ArrowRight
                size={13}
                className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </motion.a>
          </div>

          {/* Mobile & Tablet Menu Trigger Pill */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href="/start-a-project"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("/start-a-project");
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 bg-[#041510] hover:bg-[#064E3B] text-white font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>START PROJECT</span>
              <ArrowRight size={12} />
            </a>

            <motion.button
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-9 w-9 rounded-full bg-[#041510] text-white hover:bg-[#064E3B] flex items-center justify-center shadow-sm cursor-pointer shrink-0 transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </motion.button>
          </div>
        </motion.div>
      </header>

      {/* Mobile & Tablet Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 lg:hidden bg-[#041510] pt-24 pb-8 px-6 sm:px-10 flex flex-col justify-between overflow-y-auto text-white"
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
                    <motion.a
                      key={link.path}
                      href={link.path}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.22 }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.path);
                      }}
                      className={`text-left font-display text-2xl font-bold uppercase tracking-tight flex items-center justify-between py-2.5 border-b border-[#00D285]/15 cursor-pointer ${
                        isActive ? "text-[#00D285]" : "text-white/90"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight size={18} className="text-[#00D285]" />
                    </motion.a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-8 space-y-4 border-t border-[#00D285]/15">
              <a
                href="/start-a-project"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("/start-a-project");
                }}
                className="w-full py-4 rounded-full font-mono text-sm font-bold tracking-wider uppercase bg-[#00D285] text-[#041510] hover:bg-[#00e599] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>START A PROJECT</span>
                <ArrowRight size={16} />
              </a>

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
