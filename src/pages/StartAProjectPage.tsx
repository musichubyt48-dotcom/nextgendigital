import { useState, useEffect, FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ShieldCheck,
  Clock,
  Send,
  Copy,
  Check,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { submitProjectForm } from "@/lib/leadService";

interface StartAProjectPageProps {
  initialBundle?: string;
  onNavigate: (path: string) => void;
}

const PROJECT_TYPES = [
  "Professional Business Website",
  "Landing Page",
  "E-commerce Website",
  "Online Booking & Enquiry System",
  "Business Management / CRM",
  "Google Business & Growth",
];

const BUDGET_RANGES = [
  {
    id: "Professional Landing Page",
    label: "Professional Landing Page (₹2,999)",
    tier: "Website Development",
    desc: "Single-page website to introduce your business & services · 1-Yr Domain & Hosting",
  },
  {
    id: "Starter Website Plan",
    label: "Starter Website Plan (₹4,999)",
    tier: "Website Development",
    desc: "Clean, responsive starter website up to 5 pages · 1-Yr Domain & Hosting",
  },
  {
    id: "E-commerce Website",
    label: "E-commerce Website (₹9,999)",
    tier: "Website Development",
    desc: "Online store to showcase products & online shopping experience · 1-Yr Domain & Hosting",
  },
  {
    id: "Business Website Plan",
    label: "Business Website Plan (₹10,999)",
    tier: "Website Development",
    desc: "Comprehensive multi-page website with detailed service presentation · 1-Yr Domain & Hosting",
  },
  {
    id: "Advanced Website Plan",
    label: "Advanced Website Plan (₹15,999+)",
    tier: "Website Development",
    desc: "Customized design, admin panel, integrations & tailored features · 1-Yr Domain & Hosting",
  },
  {
    id: "Online Presence Package",
    label: "Online Presence Package (₹5,999)",
    tier: "Online Business Package 01",
    desc: "Starter Website + Google Business Profile optimization + WhatsApp, social & Maps setup",
  },
  {
    id: "Business Growth Package",
    label: "Business Growth Package (₹12,999)",
    tier: "Online Business Package 02",
    desc: "9–10 page Business Website + GBP optimization + digital Google Review QR & link setup",
  },
  {
    id: "Advanced Growth Package",
    label: "Advanced Growth Package (₹19,999)",
    tier: "Online Business Package 03",
    desc: "Everything in Business Growth + advanced customization, custom pages & business systems",
  },
  {
    id: "Custom",
    label: "Custom Business Systems (Custom Quote)",
    tier: "Custom Solutions",
    desc: "Hospitality, Travel, Salon, CRM, Dashboards & Automation",
  },
];

const TIMELINE_OPTIONS = [
  { id: "urgent", label: "Urgent (1–2 Weeks)", note: "Fast-track priority build" },
  { id: "standard", label: "Standard (2–4 Weeks)", note: "Balanced design & testing" },
  { id: "flexible", label: "Flexible (1–2 Months)", note: "Phased custom build" },
  { id: "discovery", label: "Discovery Stage", note: "Exploring scope & quote" },
];

const AVAILABLE_EXTRA_FEATURES = [
  "Google Business Profile Setup (₹999)",
  "Google Business Profile Optimization (₹1,499)",
  "Google Review QR System — Digital (₹499)",
  "Monthly Maintenance Plan (₹499–₹1,499+/mo)",
  "Booking & Enquiry System (Custom)",
  "CRM / Admin Dashboard (Custom)",
];

export function StartAProjectPage({ initialBundle = "", onNavigate }: StartAProjectPageProps) {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    contact: "",
    projectType: "Professional Business Website",
    budgetRange: "Online Presence Package (₹5,999)",
    timeline: "Standard (2–4 Weeks)",
    projectDetails: "",
    extraFeatures: [] as string[],
    website_hp: "",
  });

  const [submittedData, setSubmittedData] = useState(formData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    if (initialBundle) {
      let decoded = initialBundle.toLowerCase();
      try {
        decoded = decodeURIComponent(initialBundle).toLowerCase();
      } catch {
        // Fallback to raw value if URL parameter contains malformed percent-encoding
      }
      const match = BUDGET_RANGES.find(
        (b) =>
          b.id.toLowerCase() === decoded ||
          b.tier.toLowerCase().includes(decoded) ||
          b.label.toLowerCase().includes(decoded),
      );
      if (match) {
        setFormData((prev) => ({ ...prev, budgetRange: match.label }));
      }
    }
  }, [initialBundle]);

  const toggleFeature = (feature: string) => {
    setFormData((prev) => {
      const exists = prev.extraFeatures.includes(feature);
      return {
        ...prev,
        extraFeatures: exists
          ? prev.extraFeatures.filter((f) => f !== feature)
          : [...prev.extraFeatures, feature],
      };
    });
  };

  const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
  const PHONE_REGEX = /^[+0-9\s\-()]{8,25}$/;

  const validate = () => {
    const errs: Record<string, string> = {};
    const name = formData.name.trim();
    const businessName = formData.businessName.trim();
    const email = formData.email.trim();
    const contact = formData.contact.trim();

    if (!name || name.length < 2) {
      errs.name = "Full name is required (minimum 2 characters)";
    }
    if (!businessName || businessName.length < 2) {
      errs.businessName = "Business or project name is required";
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      errs.email = "A valid business email address is required";
    }
    if (!contact || !PHONE_REGEX.test(contact)) {
      errs.contact = "A valid WhatsApp or phone number is required (8-25 characters)";
    }
    if (!formData.projectType) {
      errs.projectType = "Please select a project type";
    }
    if (!formData.budgetRange) {
      errs.budgetRange = "Please select your expected budget range";
    }
    if (!formData.timeline) {
      errs.timeline = "Please choose your expected timeline";
    }
    if (!formData.projectDetails.trim() || formData.projectDetails.trim().length < 15) {
      errs.projectDetails = "Please describe your business goals in at least 15 characters";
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
      const result = await submitProjectForm(formData);

      if (result.success) {
        setSubmittedData({ ...formData });
        setIsSuccess(true);

        setFormData({
          name: "",
          businessName: "",
          email: "",
          contact: "",
          projectType: "Professional Business Website",
          budgetRange: initialBundle || "Online Presence Package (₹5,999)",
          timeline: "Standard (2–4 Weeks)",
          projectDetails: "",
          extraFeatures: [],
          website_hp: "",
        });
      } else {
        setSubmitError(
          result.message ||
            "Failed to submit project brief. Please try again or connect via WhatsApp.",
        );
      }
    } catch {
      setSubmitError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateWhatsAppHandoff = () => {
    const dataToUse = submittedData.name ? submittedData : formData;
    const message = `Hello ZIVDEV!%0A%0A*Project Request Submission:*%0A*Name:* ${encodeURIComponent(dataToUse.name)}%0A*Business:* ${encodeURIComponent(dataToUse.businessName)}%0A*Email:* ${encodeURIComponent(dataToUse.email)}%0A*Phone:* ${encodeURIComponent(dataToUse.contact)}%0A*Project Type:* ${encodeURIComponent(dataToUse.projectType)}%0A*Budget Range:* ${encodeURIComponent(dataToUse.budgetRange)}%0A*Timeline:* ${encodeURIComponent(dataToUse.timeline)}%0A*Addons:* ${encodeURIComponent(dataToUse.extraFeatures.join(", ") || "None")}%0A*Details:* ${encodeURIComponent(dataToUse.projectDetails)}%0A%0AReady to discuss!`;
    return `https://wa.me/918509332038?text=${message}`;
  };

  const handleCopySummary = () => {
    const dataToUse = submittedData.name ? submittedData : formData;
    const text = `ZIVDEV Project Brief\nName: ${dataToUse.name}\nBusiness: ${dataToUse.businessName}\nEmail: ${dataToUse.email}\nPhone: ${dataToUse.contact}\nType: ${dataToUse.projectType}\nBudget: ${dataToUse.budgetRange}\nTimeline: ${dataToUse.timeline}\nDetails: ${dataToUse.projectDetails}`;
    navigator.clipboard.writeText(text);
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2500);
  };

  return (
    <div className="w-full overflow-x-clip flex flex-col bg-[#FAF9F6] min-h-screen">
      {/* 1. Simple Centered Hero Matching Home & Work Pages (No Live Brief Tracker) */}
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 lg:pt-40 lg:pb-20 bg-[#041510] text-white border-b border-[#00D285]/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <div className="inline-flex items-center justify-center gap-2.5">
              <span className="h-px w-6 bg-[#00D285]" />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#00D285] font-semibold">
                Project Builder · 24-Hour Response
              </span>
              <span className="h-px w-6 bg-[#00D285]" />
            </div>

            <h1 className="mt-4 sm:mt-5 text-3xl sm:text-5xl md:text-6xl font-display font-extrabold uppercase tracking-tight leading-[1.04] text-white text-balance">
              Let’s Build Something <span className="text-[#00D285]">For Your Business.</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg font-sans text-[#A4CBB7] leading-relaxed max-w-2xl mx-auto">
              Select your project type, package preference, and timeline below. Every brief is
              reviewed directly with clear milestones and a 24-hour response.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Animated Form Container */}
      <div className="py-10 sm:py-16 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 28,
            scale: shouldReduceMotion ? 1 : 0.98,
          }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
          className="bg-white rounded-2xl p-5 sm:p-10 md:p-12 border border-[#00D285]/20 shadow-sm relative"
        >
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="project-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="text-center py-8 sm:py-12 space-y-6"
              >
                <div className="h-14 w-14 rounded-xl bg-[#00D285]/15 border border-[#00D285]/30 text-[#0E744D] flex items-center justify-center mx-auto">
                  <CheckCircle2 size={30} className="text-[#0E744D]" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#0E744D] font-bold block">
                    Enquiry Successfully Logged
                  </span>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#041510]">
                    Project Request Confirmed
                  </h2>
                  <p className="text-base text-[#0A241D]/80 max-w-lg mx-auto font-sans leading-relaxed">
                    Thank you,{" "}
                    <span className="font-bold text-[#041510]">
                      {submittedData.name || formData.name}
                    </span>
                    ! Our team has received your brief for{" "}
                    <span className="font-bold text-[#041510]">
                      {submittedData.businessName || formData.businessName}
                    </span>{" "}
                    and will reach out via email (
                    <span className="underline">{submittedData.email || formData.email}</span>) and
                    WhatsApp within 24 business hours.
                  </p>
                </div>

                <div className="my-6 p-5 rounded-xl bg-[#F8FAF9] border border-[#00D285]/20 text-left max-w-lg mx-auto space-y-2 text-xs font-mono text-[#041510]">
                  <div className="flex items-center justify-between pb-2 border-b border-[#00D285]/15">
                    <span className="font-bold uppercase tracking-wider text-[#041510]">
                      Submitted Scope Summary
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1 text-[0.6875rem] font-bold text-[#0E744D] hover:text-[#041510] cursor-pointer"
                    >
                      {copiedBrief ? (
                        <>
                          <Check size={12} className="text-[#0E744D]" />
                          <span className="text-[#0E744D]">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 text-[0.75rem] text-[#0A241D]/80">
                    <div>
                      <span className="text-[#0A241D]/60 font-semibold">Type:</span>{" "}
                      {submittedData.projectType || formData.projectType}
                    </div>
                    <div>
                      <span className="text-[#0A241D]/60 font-semibold">Timeline:</span>{" "}
                      {submittedData.timeline || formData.timeline}
                    </div>
                    <div className="col-span-2">
                      <span className="text-[#0A241D]/60 font-semibold">Budget:</span>{" "}
                      {submittedData.budgetRange || formData.budgetRange}
                    </div>
                  </div>
                </div>

                <div className="pt-2 max-w-md mx-auto space-y-3">
                  <a
                    href={generateWhatsAppHandoff()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-lg bg-[#00D285] text-[#041510] hover:bg-[#00e599] font-mono text-xs uppercase tracking-wider font-extrabold transition-colors"
                  >
                    <MessageCircle size={16} />
                    <span>Send Direct Copy on WhatsApp</span>
                  </a>
                  <p className="text-xs font-mono text-[#0A241D]/60">
                    Prefer real-time chat? Connect with us directly on WhatsApp.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#00D285]/15">
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/");
                    }}
                    className="inline-block text-xs font-mono font-bold uppercase tracking-wider text-[#0E744D] hover:text-[#041510] hover:underline cursor-pointer"
                  >
                    ← Return to ZIVDEV Home
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="project-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-8"
                noValidate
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

                {/* Row 1: Name & Business Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-mono uppercase tracking-wider font-bold text-[#041510]"
                    >
                      Your Name *
                    </label>
                    <div
                      className={`relative rounded-xl transition-all duration-200 ${
                        focusedField === "name"
                          ? "ring-2 ring-[#00D285] shadow-sm"
                          : "hover:border-[#00D285]/40"
                      }`}
                    >
                      <input
                        id="client-name"
                        type="text"
                        required
                        value={formData.name}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: "" });
                        }}
                        placeholder="e.g. Anand Sen"
                        className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3.5 rounded-xl border text-base sm:text-sm font-sans text-[#041510] bg-[#F8FAF9] focus:bg-white focus:outline-none transition-all ${
                          errors.name ? "border-red-500 bg-red-50/40" : "border-[#00D285]/20"
                        }`}
                      />
                    </div>
                    <AnimatePresence>
                      {errors.name && (
                        <motion.span
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs text-red-600 font-mono flex items-center gap-1"
                        >
                          <AlertCircle size={12} />
                          <span>{errors.name}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="business-name"
                      className="block text-xs font-mono uppercase tracking-wider font-bold text-[#041510]"
                    >
                      Business Name *
                    </label>
                    <div
                      className={`relative rounded-xl transition-all duration-200 ${
                        focusedField === "businessName"
                          ? "ring-2 ring-[#00D285] shadow-sm"
                          : "hover:border-[#00D285]/40"
                      }`}
                    >
                      <input
                        id="business-name"
                        type="text"
                        required
                        value={formData.businessName}
                        onFocus={() => setFocusedField("businessName")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setFormData({ ...formData, businessName: e.target.value });
                          if (errors.businessName) setErrors({ ...errors, businessName: "" });
                        }}
                        placeholder="e.g. Queen Gallery, Sungava Resort"
                        className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3.5 rounded-xl border text-base sm:text-sm font-sans text-[#041510] bg-[#F8FAF9] focus:bg-white focus:outline-none transition-all ${
                          errors.businessName
                            ? "border-red-500 bg-red-50/40"
                            : "border-[#00D285]/20"
                        }`}
                      />
                    </div>
                    <AnimatePresence>
                      {errors.businessName && (
                        <motion.span
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs text-red-600 font-mono flex items-center gap-1"
                        >
                          <AlertCircle size={12} />
                          <span>{errors.businessName}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Row 2: Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="client-email"
                      className="block text-xs font-mono uppercase tracking-wider font-bold text-[#041510]"
                    >
                      Email Address *
                    </label>
                    <div
                      className={`relative rounded-xl transition-all duration-200 ${
                        focusedField === "email"
                          ? "ring-2 ring-[#00D285] shadow-sm"
                          : "hover:border-[#00D285]/40"
                      }`}
                    >
                      <input
                        id="client-email"
                        type="email"
                        required
                        value={formData.email}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: "" });
                        }}
                        placeholder="e.g. anand@business.com"
                        className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3.5 rounded-xl border text-base sm:text-sm font-sans text-[#041510] bg-[#F8FAF9] focus:bg-white focus:outline-none transition-all ${
                          errors.email ? "border-red-500 bg-red-50/40" : "border-[#00D285]/20"
                        }`}
                      />
                    </div>
                    <AnimatePresence>
                      {errors.email && (
                        <motion.span
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs text-red-600 font-mono flex items-center gap-1"
                        >
                          <AlertCircle size={12} />
                          <span>{errors.email}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="client-contact"
                      className="block text-xs font-mono uppercase tracking-wider font-bold text-[#041510]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <div
                      className={`relative rounded-xl transition-all duration-200 ${
                        focusedField === "contact"
                          ? "ring-2 ring-[#00D285] shadow-sm"
                          : "hover:border-[#00D285]/40"
                      }`}
                    >
                      <input
                        id="client-contact"
                        type="tel"
                        required
                        value={formData.contact}
                        onFocus={() => setFocusedField("contact")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setFormData({ ...formData, contact: e.target.value });
                          if (errors.contact) setErrors({ ...errors, contact: "" });
                        }}
                        placeholder="e.g. +91 98765 43210"
                        className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3.5 rounded-xl border text-base sm:text-sm font-sans text-[#041510] bg-[#F8FAF9] focus:bg-white focus:outline-none transition-all ${
                          errors.contact ? "border-red-500 bg-red-50/40" : "border-[#00D285]/20"
                        }`}
                      />
                    </div>
                    <AnimatePresence>
                      {errors.contact && (
                        <motion.span
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs text-red-600 font-mono flex items-center gap-1"
                        >
                          <AlertCircle size={12} />
                          <span>{errors.contact}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Project Type */}
                <div className="space-y-2.5 pt-1">
                  <span
                    id="project-type-group-label"
                    className="block text-xs font-mono uppercase tracking-wider font-bold text-[#041510]"
                  >
                    Project Type *
                  </span>
                  <div
                    role="group"
                    aria-labelledby="project-type-group-label"
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5"
                  >
                    {PROJECT_TYPES.map((type) => {
                      const isSelected = formData.projectType === type;
                      return (
                        <motion.button
                          key={type}
                          type="button"
                          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setFormData({ ...formData, projectType: type });
                            if (errors.projectType) setErrors({ ...errors, projectType: "" });
                          }}
                          className={`p-3 sm:p-3.5 rounded-xl border text-xs font-mono font-medium text-left transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-[#06211A] text-[#00D285] border-[#00D285] font-bold"
                              : "bg-[#F8FAF9] text-[#041510] border-[#00D285]/15 hover:bg-[#E8F7EE]"
                          }`}
                        >
                          {type}
                        </motion.button>
                      );
                    })}
                  </div>
                  {errors.projectType && (
                    <span className="text-xs text-red-600 font-mono block">
                      {errors.projectType}
                    </span>
                  )}
                </div>

                {/* Budget Range */}
                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      id="budget-range-group-label"
                      className="block text-xs font-mono uppercase tracking-wider font-bold text-[#041510]"
                    >
                      Budget Range *
                    </span>
                    <a
                      href="/pricing"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("/pricing");
                      }}
                      className="text-[0.6875rem] font-mono font-bold text-[#0E744D] hover:text-[#041510] underline underline-offset-2"
                    >
                      Compare plans &amp; packages
                    </a>
                  </div>
                  <div
                    role="group"
                    aria-labelledby="budget-range-group-label"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    {BUDGET_RANGES.map((range) => {
                      const isSelected = formData.budgetRange.includes(range.id);
                      return (
                        <motion.button
                          key={range.id}
                          type="button"
                          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                          whileTap={{ scale: 0.985 }}
                          onClick={() => {
                            setFormData({ ...formData, budgetRange: range.label });
                            if (errors.budgetRange) setErrors({ ...errors, budgetRange: "" });
                          }}
                          className={`p-4 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? "bg-[#06211A] text-[#FFFFFF] border-[#00D285]"
                              : "bg-[#F8FAF9] text-[#041510] border-[#00D285]/15 hover:bg-[#E8F7EE]"
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span
                              className={`font-mono text-xs font-bold uppercase tracking-wider ${
                                isSelected ? "text-[#00D285]" : "text-[#041510]"
                              }`}
                            >
                              {range.tier}
                            </span>
                            {isSelected && <Check size={14} className="text-[#00D285]" />}
                          </div>
                          <div className="mt-2 space-y-0.5">
                            <span className="font-display font-bold text-base sm:text-lg block">
                              {range.label}
                            </span>
                            <span
                              className={`text-[0.6875rem] block font-sans ${
                                isSelected ? "text-[#E8F7EE]/80" : "text-[#0A241D]/70"
                              }`}
                            >
                              {range.desc}
                            </span>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                  {errors.budgetRange && (
                    <span className="text-xs text-red-600 font-mono block">
                      {errors.budgetRange}
                    </span>
                  )}
                </div>

                {/* Timeline */}
                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between">
                    <span
                      id="timeline-group-label"
                      className="text-xs font-mono uppercase tracking-wider font-bold text-[#041510] flex items-center gap-1.5"
                    >
                      <Clock size={13} className="text-[#0E744D]" />
                      <span>Timeline *</span>
                    </span>
                    <span className="text-[0.6875rem] font-mono text-[#0A241D]/60">
                      Expected launch window
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-labelledby="timeline-group-label"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
                  >
                    {TIMELINE_OPTIONS.map((opt) => {
                      const isSelected = formData.timeline === opt.label;
                      return (
                        <motion.button
                          key={opt.id}
                          type="button"
                          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setFormData({ ...formData, timeline: opt.label });
                            if (errors.timeline) setErrors({ ...errors, timeline: "" });
                          }}
                          className={`p-3 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? "bg-[#06211A] text-[#00D285] border-[#00D285] font-bold"
                              : "bg-[#F8FAF9] text-[#041510] border-[#00D285]/15 hover:bg-[#E8F7EE]"
                          }`}
                        >
                          <span className="font-mono text-xs font-bold block">{opt.label}</span>
                          <span
                            className={`text-[0.625rem] mt-1 block font-sans ${
                              isSelected ? "text-[#00D285]/80" : "text-[#0A241D]/70"
                            }`}
                          >
                            {opt.note}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                  {errors.timeline && (
                    <span className="text-xs text-red-600 font-mono block">{errors.timeline}</span>
                  )}
                </div>

                {/* Extra Features / Addons */}
                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between">
                    <span
                      id="integrations-group-label"
                      className="block text-xs font-mono uppercase tracking-wider font-bold text-[#041510]"
                    >
                      Business Integrations (Optional)
                    </span>
                    <span className="text-[0.6875rem] font-mono text-[#0A241D]/60">
                      Select any that apply
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-labelledby="integrations-group-label"
                    className="flex flex-wrap gap-2"
                  >
                    {AVAILABLE_EXTRA_FEATURES.map((feat) => {
                      const isSelected = formData.extraFeatures.includes(feat);
                      return (
                        <motion.button
                          key={feat}
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => toggleFeature(feat)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-mono transition-colors border cursor-pointer ${
                            isSelected
                              ? "bg-[#00D285] text-[#041510] border-[#00D285] font-bold"
                              : "bg-[#F8FAF9] text-[#041510] border-[#00D285]/15 hover:bg-[#E8F7EE]"
                          }`}
                        >
                          {isSelected ? "✓ " : "+ "}
                          {feat}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Project Details */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="project-details"
                      className="block text-xs font-mono uppercase tracking-wider font-bold text-[#041510]"
                    >
                      Project Details *
                    </label>
                    <span className="text-[0.6875rem] font-mono text-[#0A241D]/60">
                      {formData.projectDetails.length} characters
                    </span>
                  </div>
                  <div
                    className={`relative rounded-xl transition-colors duration-200 ${
                      focusedField === "projectDetails"
                        ? "ring-2 ring-[#00D285]/30"
                        : "hover:border-[#00D285]/40"
                    }`}
                  >
                    <textarea
                      id="project-details"
                      required
                      rows={4}
                      value={formData.projectDetails}
                      onFocus={() => setFocusedField("projectDetails")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => {
                        setFormData({ ...formData, projectDetails: e.target.value });
                        if (errors.projectDetails) setErrors({ ...errors, projectDetails: "" });
                      }}
                      placeholder="Tell us about your business, what customers should be able to do on your website, any reference websites, or custom workflow requirements..."
                      className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3.5 rounded-xl border text-base sm:text-sm font-sans text-[#041510] bg-[#F8FAF9] focus:bg-white focus:outline-none transition-colors resize-none ${
                        errors.projectDetails
                          ? "border-red-500 bg-red-50/40"
                          : "border-[#00D285]/20"
                      }`}
                    />
                  </div>
                  <AnimatePresence>
                    {errors.projectDetails && (
                      <motion.span
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-red-600 font-mono flex items-center gap-1"
                      >
                        <AlertCircle size={12} />
                        <span>{errors.projectDetails}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Submit Section */}
                <div className="pt-4 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#0A241D]/75">
                    <ShieldCheck size={14} className="text-[#0E744D]" />
                    <span>Zero spam guarantee · Direct review · Clear milestone plan</span>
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
                    className="w-full !py-4.5 text-xs sm:text-sm font-mono tracking-wider font-bold"
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="h-4 w-4 rounded-full border-2 border-[#041510] border-t-transparent animate-spin" />
                        <span>Sending Project Brief...</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2">
                        <Send size={15} />
                        <span>SUBMIT PROJECT BRIEF</span>
                        <ArrowRight size={15} />
                      </span>
                    )}
                  </MagneticButton>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

export default StartAProjectPage;
