import { useState, FormEvent } from "react";
import {
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowDown,
  Shield,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  Instagram,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { submitContactForm } from "@/lib/leadService";
import logo from "@/assets/opt/zivdev_main_logo.webp";

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    projectType: "Business Website",
    budget: "Online Presence Package (₹5,999)",
    message: "",
    website_hp: "",
  });

  const [submittedData, setSubmittedData] = useState(formData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const contactCards = [
    {
      icon: MessageCircle,
      title: "WhatsApp Direct",
      value: "+91 85093 32038",
      sub: "Typical response: Under 15 mins",
      link: "https://wa.me/918509332038?text=Hello%20ZIVDEV,%20I%20would%20like%20to%20discuss%20a%20website%20project.",
      cta: "Chat on WhatsApp",
    },
    {
      icon: Instagram,
      title: "Instagram Official",
      value: "@zivdevofficial",
      sub: "Follow updates, showcases & direct messages",
      link: "https://www.instagram.com/zivdevofficial?stkn=dDVtNHN6OGVrbHZ4",
      cta: "Open Instagram",
    },
    {
      icon: Mail,
      title: "Direct Email",
      value: "zivdevofficial@gmail.com",
      sub: "Formal briefs & project proposals",
      link: "mailto:zivdevofficial@gmail.com",
      cta: "Send an Email",
    },
    {
      icon: Phone,
      title: "Studio Phone",
      value: "+91 85093 32038",
      sub: "Mon–Sat · 9:00 AM – 8:00 PM IST",
      link: "tel:+918509332038",
      cta: "Call Directly",
    },
    {
      icon: MapPin,
      title: "Service Region",
      value: "West Bengal & Sikkim, India",
      sub: "Siliguri, Gangtok, Namchi, Jorethang, Darjeeling, Kalimpong & worldwide",
      link: null,
      cta: "Remote-First Studio",
    },
  ];

  const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
  const PHONE_REGEX = /^[+0-9\s\-()]{8,25}$/;

  const validate = () => {
    const errs: Record<string, string> = {};
    const name = formData.name.trim();
    const business = formData.businessName.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const message = formData.message.trim();

    if (!name || name.length < 2) errs.name = "Full name is required (minimum 2 characters)";
    if (!business || business.length < 2) errs.businessName = "Business or brand name is required";
    if (!email || !EMAIL_REGEX.test(email)) {
      errs.email = "Please provide a valid, well-formed email address";
    }
    if (!phone || !PHONE_REGEX.test(phone)) {
      errs.phone = "Valid contact or WhatsApp number is required (8-25 characters)";
    }
    if (!message || message.length < 10) {
      errs.message = "Please include a brief description of your needs (10+ characters)";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const result = await submitContactForm(formData);

      if (result.success) {
        setSubmittedData({ ...formData });
        setIsSuccess(true);
        setFormData({
          name: "",
          businessName: "",
          email: "",
          phone: "",
          projectType: "Business Website",
          budget: "Online Presence Package (₹5,999)",
          message: "",
          website_hp: "",
        });
      } else {
        setSubmitError(
          result.message || "Failed to submit. Please try again or reach out on WhatsApp.",
        );
      }
    } catch {
      setSubmitError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenWhatsAppBrief = () => {
    const dataToUse = submittedData.name ? submittedData : formData;
    const text = `*New Website Inquiry from Contact Page*\n*Name:* ${dataToUse.name}\n*Business:* ${dataToUse.businessName}\n*Phone:* ${dataToUse.phone}\n*Email:* ${dataToUse.email}\n*Type:* ${dataToUse.projectType}\n*Budget:* ${dataToUse.budget}\n*Brief:* ${dataToUse.message}`;
    window.open(
      `https://wa.me/918509332038?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const scrollToForm = () => {
    const el = document.getElementById("contact-form-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full min-h-screen overflow-x-clip flex flex-col bg-[#FAF9F6]">
      {/* 1. MotionSites-Inspired Direct Communication Hero */}
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-18 md:pt-36 md:pb-22 bg-[#041510] text-white border-b border-[#00D285]/15 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 78% 45%, rgba(0, 210, 133, 0.16) 0%, rgba(6, 33, 26, 0.45) 42%, rgba(4, 21, 16, 0.98) 78%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2.5"
              >
                <span className="h-px w-6 bg-[#00D285]" />
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#00D285] font-bold">
                  Direct Studio Communication
                </span>
              </motion.div>

              <h1 className="text-2xl sm:text-4xl lg:text-[3.35rem] font-display font-extrabold uppercase text-white tracking-tight leading-[1.06] text-balance">
                <motion.span
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] as const }}
                  className="block"
                >
                  Let’s Talk About
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] as const }}
                  className="block text-[#00D285]"
                >
                  Your Next Project.
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-sm sm:text-base md:text-lg text-[#A4CBB7] font-sans leading-relaxed max-w-2xl"
              >
                Have a website, online store, or business system in mind? Speak directly with our
                team for clear scope advice, honest timelines, and straightforward pricing.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-5 flex flex-col items-stretch gap-3.5"
            >
              {/* Full-Scale ZIVDEV + Animated "U" Partnership Showcase Card Above Chat on WhatsApp */}
              <div className="relative rounded-2xl bg-gradient-to-br from-[#072A20] via-[#06211A] to-[#041510] border border-[#00D285]/35 px-4 py-6 sm:px-6 sm:py-10 flex flex-col items-center justify-center gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.42)] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 72% 45%, rgba(0, 210, 133, 0.18) 0%, transparent 62%)",
                  }}
                />

                <div className="relative z-10 flex items-center justify-center gap-4 sm:gap-6 flex-wrap">
                  <div className="flex items-center gap-3 sm:gap-3.5">
                    <div className="h-14 w-14 sm:h-20 sm:w-20 rounded-2xl bg-[#FAF9F6] border-2 border-[#00D285]/45 flex items-center justify-center p-2.5 sm:p-3 shadow-[0_10px_28px_rgba(0,0,0,0.35)] shrink-0">
                      <img
                        src={logo}
                        alt="ZIVDEV Logo"
                        width={64}
                        height={64}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="font-display font-extrabold text-xl sm:text-2xl md:text-[1.75rem] tracking-tight text-white uppercase">
                      ZIVDEV
                    </span>
                  </div>

                  <motion.span
                    animate={shouldReduceMotion ? undefined : { scale: [1, 1.18, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="font-display text-2xl sm:text-3xl font-extrabold text-[#00D285] select-none"
                    aria-hidden="true"
                  >
                    +
                  </motion.span>

                  {/* Oversized Animated "U" Emblem */}
                  <motion.div
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : {
                            y: [0, -6, 0],
                            scale: [1, 1.07, 1],
                            rotate: [0, 4, -4, 0],
                          }
                    }
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    className="relative h-14 w-14 sm:h-20 sm:w-20 rounded-2xl bg-[#00D285] text-[#041510] flex items-center justify-center shadow-[0_0_36px_rgba(0,210,133,0.48)] shrink-0"
                    aria-label="You"
                  >
                    <span className="font-display font-extrabold text-3xl sm:text-5xl leading-none tracking-tight">
                      U
                    </span>
                  </motion.div>
                </div>

                <span className="relative z-10 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-[#A4CBB7]/90 text-center">
                  One Dedicated Partnership · Built Around Your Goals
                </span>
              </div>

              <a
                href="https://wa.me/918509332038?text=Hello%20ZIVDEV,%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-lg font-mono text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#00D285] text-[#041510] hover:bg-[#00e599] transition-colors whitespace-nowrap"
              >
                <MessageCircle size={16} />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg font-mono text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#06211A] hover:bg-[#092C22] text-[#E8F7EE] border border-[#00D285]/30 hover:border-[#00D285]/60 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Write a Message</span>
                <ArrowDown size={15} className="text-[#00D285]" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Contact Channels + Message Form */}
      <section
        id="contact-form-section"
        className="py-12 sm:py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* LEFT SIDE: Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="space-y-2 pb-4 border-b border-[#00D285]/15"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-[#0E744D] font-bold block">
                Reach Us Directly
              </span>
              <h2 className="font-display font-bold text-2xl text-[#041510]">Direct Channels</h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {contactCards.map((card, idx) => {
                const IconComponent = card.icon;
                const CardWrapper = card.link ? "a" : "div";

                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    whileHover={card.link && !shouldReduceMotion ? { x: 4 } : undefined}
                    transition={{
                      delay: idx * 0.06,
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1] as const,
                    }}
                  >
                    <CardWrapper
                      href={card.link || undefined}
                      target={card.link?.startsWith("http") ? "_blank" : undefined}
                      rel={card.link?.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={`block p-4 sm:p-5 rounded-xl bg-white border border-[#00D285]/20 shadow-xs transition-colors duration-200 group ${
                        card.link
                          ? "hover:border-[#00D285]/60 hover:bg-[#F8FAF9] cursor-pointer"
                          : ""
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="h-10 w-10 rounded-lg bg-[#00D285]/15 flex items-center justify-center text-[#0E744D] shrink-0 group-hover:bg-[#00D285] group-hover:text-[#041510] transition-colors duration-200">
                          <IconComponent size={18} />
                        </div>
                        <div className="space-y-0.5 flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] sm:text-xs text-[#0E744D] uppercase tracking-wider font-bold">
                              {card.title}
                            </span>
                            {card.link && (
                              <span className="text-[10px] sm:text-[0.6875rem] font-mono font-bold text-[#041510] group-hover:text-[#0E744D] transition-colors flex items-center gap-1 whitespace-nowrap">
                                <span>{card.cta}</span>
                                <ArrowRight size={11} />
                              </span>
                            )}
                          </div>
                          <div className="font-display font-bold text-sm sm:text-base text-[#041510] truncate">
                            {card.value}
                          </div>
                          <div className="font-sans text-[11px] sm:text-xs text-[#0A241D]/70">
                            {card.sub}
                          </div>
                          {card.title === "Service Region" && (
                            <div className="pt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-mono">
                              <a
                                href="/website-development-siliguri"
                                onClick={(e) => {
                                  e.preventDefault();
                                  onNavigate("/website-development-siliguri");
                                }}
                                className="text-[#0E744D] hover:text-[#041510] font-bold underline underline-offset-2"
                              >
                                Siliguri &amp; North Bengal
                              </a>
                              <a
                                href="/ecommerce-website-development-siliguri"
                                onClick={(e) => {
                                  e.preventDefault();
                                  onNavigate("/ecommerce-website-development-siliguri");
                                }}
                                className="text-[#0E744D] hover:text-[#041510] font-bold underline underline-offset-2"
                              >
                                E-commerce Siliguri
                              </a>
                              <a
                                href="/website-development-sikkim"
                                onClick={(e) => {
                                  e.preventDefault();
                                  onNavigate("/website-development-sikkim");
                                }}
                                className="text-[#0E744D] hover:text-[#041510] font-bold underline underline-offset-2"
                              >
                                Sikkim &amp; Gangtok
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardWrapper>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.45 }}
              className="pt-4 border-t border-[#00D285]/15 grid grid-cols-2 gap-3 text-xs font-mono text-[#0A241D]/80"
            >
              <div className="flex items-center gap-2">
                <Shield size={14} className="text-[#0E744D]" />
                <span>NDA &amp; Privacy Safe</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-[#0E744D]" />
                <span>Quick Reply</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Animated Message Form */}
          <motion.div
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 28,
              scale: shouldReduceMotion ? 1 : 0.98,
            }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-2xl p-5 sm:p-8 md:p-10 border border-[#00D285]/20 shadow-sm">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="py-10 text-center space-y-6"
                  >
                    <div className="h-14 w-14 rounded-xl bg-[#00D285]/15 border border-[#00D285]/30 flex items-center justify-center text-[#0E744D] mx-auto">
                      <CheckCircle2 size={28} />
                    </div>
                    <div className="space-y-2">
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#041510]">
                        Inquiry Received Successfully
                      </h2>
                      <p className="text-sm sm:text-base font-sans text-[#0A241D]/80 max-w-md mx-auto">
                        Thank you,{" "}
                        <strong className="text-[#041510]">
                          {submittedData.name || formData.name}
                        </strong>
                        . Our team will review your project brief and respond within 24 business
                        hours.
                      </p>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleOpenWhatsAppBrief}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider text-[#041510] bg-[#00D285] hover:bg-[#00e599] transition-colors cursor-pointer"
                      >
                        <MessageCircle size={15} />
                        <span>Send Summary to WhatsApp</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsSuccess(false);
                          setSubmitError(null);
                          setFormData({
                            name: "",
                            businessName: "",
                            email: "",
                            phone: "",
                            projectType: "Business Website",
                            budget: "Online Presence Package (₹5,999)",
                            message: "",
                            website_hp: "",
                          });
                        }}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider text-[#041510] bg-white border border-[#00D285]/30 hover:bg-[#00D285]/10 transition-colors cursor-pointer"
                      >
                        <span>Send Another Inquiry</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="hidden" aria-hidden="true" style={{ display: "none" }}>
                      <input
                        type="text"
                        name="website_hp"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website_hp || ""}
                        onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
                      />
                    </div>

                    <div className="border-b border-[#00D285]/15 pb-4">
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#041510] tracking-tight">
                        Send Us a Message
                      </h2>
                      <p className="text-xs sm:text-sm font-sans text-[#0A241D]/75 mt-1">
                        Fill out the form below and we will get back with clear options and
                        timeline.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-mono uppercase tracking-wider text-[#041510] font-bold"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          onFocus={() => setFocusedField("name")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Ashutosh Kumar"
                          className={`w-full px-4 py-3 rounded-xl border text-sm font-sans text-[#041510] placeholder-[#0A241D]/40 outline-none transition-colors duration-200 ${
                            focusedField === "name"
                              ? "border-[#00D285] ring-2 ring-[#00D285]/15 bg-white"
                              : "border-[#00D285]/20 bg-[#F8FAF9] hover:border-[#00D285]/40"
                          } ${errors.name ? "!border-rose-500 !bg-rose-50/50" : ""}`}
                        />
                        {errors.name && (
                          <p className="text-[0.6875rem] text-rose-600 flex items-center gap-1 font-sans">
                            <AlertCircle size={11} />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-business"
                          className="block text-xs font-mono uppercase tracking-wider text-[#041510] font-bold"
                        >
                          Business / Brand Name *
                        </label>
                        <input
                          id="contact-business"
                          type="text"
                          value={formData.businessName}
                          onChange={(e) =>
                            setFormData({ ...formData, businessName: e.target.value })
                          }
                          onFocus={() => setFocusedField("businessName")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Sungava Resort, Queen Gallery, etc."
                          className={`w-full px-4 py-3 rounded-xl border text-sm font-sans text-[#041510] placeholder-[#0A241D]/40 outline-none transition-colors duration-200 ${
                            focusedField === "businessName"
                              ? "border-[#00D285] ring-2 ring-[#00D285]/15 bg-white"
                              : "border-[#00D285]/20 bg-[#F8FAF9] hover:border-[#00D285]/40"
                          } ${errors.businessName ? "!border-rose-500 !bg-rose-50/50" : ""}`}
                        />
                        {errors.businessName && (
                          <p className="text-[0.6875rem] text-rose-600 flex items-center gap-1 font-sans">
                            <AlertCircle size={11} />
                            <span>{errors.businessName}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-mono uppercase tracking-wider text-[#041510] font-bold"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          onFocus={() => setFocusedField("email")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="you@yourcompany.com"
                          className={`w-full px-4 py-3 rounded-xl border text-sm font-sans text-[#041510] placeholder-[#0A241D]/40 outline-none transition-colors duration-200 ${
                            focusedField === "email"
                              ? "border-[#00D285] ring-2 ring-[#00D285]/15 bg-white"
                              : "border-[#00D285]/20 bg-[#F8FAF9] hover:border-[#00D285]/40"
                          } ${errors.email ? "!border-rose-500 !bg-rose-50/50" : ""}`}
                        />
                        {errors.email && (
                          <p className="text-[0.6875rem] text-rose-600 flex items-center gap-1 font-sans">
                            <AlertCircle size={11} />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-mono uppercase tracking-wider text-[#041510] font-bold"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          onFocus={() => setFocusedField("phone")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="+91 98765 43210"
                          className={`w-full px-4 py-3 rounded-xl border text-sm font-sans text-[#041510] placeholder-[#0A241D]/40 outline-none transition-colors duration-200 ${
                            focusedField === "phone"
                              ? "border-[#00D285] ring-2 ring-[#00D285]/15 bg-white"
                              : "border-[#00D285]/20 bg-[#F8FAF9] hover:border-[#00D285]/40"
                          } ${errors.phone ? "!border-rose-500 !bg-rose-50/50" : ""}`}
                        />
                        {errors.phone && (
                          <p className="text-[0.6875rem] text-rose-600 flex items-center gap-1 font-sans">
                            <AlertCircle size={11} />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-project-type"
                          className="block text-xs font-mono uppercase tracking-wider text-[#041510] font-bold"
                        >
                          Project Type
                        </label>
                        <select
                          id="contact-project-type"
                          value={formData.projectType}
                          onChange={(e) =>
                            setFormData({ ...formData, projectType: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl border border-[#00D285]/20 bg-[#F8FAF9] text-sm font-sans text-[#041510] outline-none focus:border-[#00D285] focus:ring-2 focus:ring-[#00D285]/15 focus:bg-white transition-colors cursor-pointer"
                        >
                          <option value="Business Website">Professional Business Website</option>
                          <option value="Landing Page">Professional Landing Page (₹2,999)</option>
                          <option value="E-commerce">E-commerce Website (₹9,999)</option>
                          <option value="Booking & Enquiry System">
                            Online Booking &amp; Enquiry System
                          </option>
                          <option value="Google Business & QR">
                            Google Business Profile &amp; Digital Review QR
                          </option>
                          <option value="Custom Business Systems">
                            Custom Business Systems / CRM / Dashboard
                          </option>
                          <option value="Monthly Maintenance">
                            Optional Monthly Maintenance Plan
                          </option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-budget"
                          className="block text-xs font-mono uppercase tracking-wider text-[#041510] font-bold"
                        >
                          Package / Budget Preference
                        </label>
                        <select
                          id="contact-budget"
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#00D285]/20 bg-[#F8FAF9] text-sm font-sans text-[#041510] outline-none focus:border-[#00D285] focus:ring-2 focus:ring-[#00D285]/15 focus:bg-white transition-colors cursor-pointer"
                        >
                          <option value="Professional Landing Page (₹2,999)">
                            Professional Landing Page (₹2,999)
                          </option>
                          <option value="Starter Website Plan (₹4,999)">
                            Starter Website Plan (₹4,999)
                          </option>
                          <option value="E-commerce Website (₹9,999)">
                            E-commerce Website (₹9,999)
                          </option>
                          <option value="Business Website Plan (₹10,999)">
                            Business Website Plan (₹10,999)
                          </option>
                          <option value="Advanced Website Plan (₹15,999+)">
                            Advanced Website Plan (₹15,999+)
                          </option>
                          <option value="Online Presence Package (₹5,999)">
                            Online Presence Package (₹5,999)
                          </option>
                          <option value="Business Growth Package (₹12,999)">
                            Business Growth Package (₹12,999)
                          </option>
                          <option value="Advanced Growth Package (₹19,999)">
                            Advanced Growth Package (₹19,999)
                          </option>
                          <option value="Individual Service (₹499 - ₹1,499)">
                            Individual Service (GBP / Digital Review QR)
                          </option>
                          <option value="Custom Business Systems (Custom Quote)">
                            Custom Business Systems (Custom Quote)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-mono uppercase tracking-wider text-[#041510] font-bold"
                      >
                        Project Brief &amp; Requirements *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Tell us what you want to achieve, features you need (like WhatsApp enquiry or online booking), and any reference websites..."
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-sans text-[#041510] placeholder-[#0A241D]/40 outline-none transition-colors duration-200 resize-none ${
                          focusedField === "message"
                            ? "border-[#00D285] ring-2 ring-[#00D285]/15 bg-white"
                            : "border-[#00D285]/20 bg-[#F8FAF9] hover:border-[#00D285]/40"
                        } ${errors.message ? "!border-rose-500 !bg-rose-50/50" : ""}`}
                      />
                      {errors.message && (
                        <p className="text-[0.6875rem] text-rose-600 flex items-center gap-1 font-sans">
                          <AlertCircle size={11} />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-800 text-xs font-sans flex items-start gap-3"
                      >
                        <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-bold">Submission could not be completed</p>
                          <p className="text-rose-700 leading-relaxed">{submitError}</p>
                        </div>
                      </motion.div>
                    )}

                    <MagneticButton
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                      className="w-full !py-4 text-xs sm:text-sm font-mono tracking-wider font-bold"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                          <span>Sending Brief...</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2">
                          <span>SUBMIT PROJECT BRIEF</span>
                          <Send size={15} />
                        </span>
                      )}
                    </MagneticButton>

                    <div className="pt-2 text-center">
                      <p className="text-[0.6875rem] font-mono text-[#0A241D]/70">
                        Want a step-by-step project scope questionnaire?{" "}
                        <a
                          href="/start-a-project"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate("/start-a-project");
                          }}
                          className="text-[#041510] underline font-bold hover:text-[#0E744D] cursor-pointer transition-colors"
                        >
                          Open Interactive Project Builder →
                        </a>
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
