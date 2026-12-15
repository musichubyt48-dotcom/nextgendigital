import { ArrowUpRight, MessageCircle, Mail, Instagram, ArrowUp } from "lucide-react";
import logo from "@/assets/opt/zivdev_main_logo.webp";

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#041510] text-[#E8F7EE] border-t border-[#00D285]/20 pt-10 sm:pt-16 pb-8 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 pb-8 sm:pb-14 border-b border-[#00D285]/15">
          {/* Col 1: Studio Brand & Positioning */}
          <div className="sm:col-span-2 md:col-span-12 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src={logo}
                alt="ZIVDEV Website Development Studio Logo"
                width={36}
                height={36}
                loading="lazy"
                decoding="async"
                className="h-9 w-9 object-contain rounded-lg"
              />
              <span className="font-display font-bold text-xl uppercase tracking-tight text-[#FFFFFF]">
                ZIVDEV
              </span>
            </div>
            <p className="text-sm text-[#A4CBB7] max-w-sm leading-relaxed font-sans">
              We build professional websites, e-commerce stores, and digital systems around your
              business — serving Siliguri, Gangtok, Sikkim, North Bengal, and clients worldwide.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-[#00D285]">
              <span className="h-2 w-2 rounded-full bg-[#00D285]" />
              <span>Siliguri · Sikkim · North Bengal · Worldwide</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="sm:col-span-1 md:col-span-3 lg:col-span-2 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00D285] font-bold block">
              Navigation
            </span>
            <ul className="space-y-2 text-sm font-sans">
              {[
                { label: "Home", path: "/" },
                { label: "About Studio", path: "/about" },
                { label: "Services & Scope", path: "/services" },
                { label: "Selected Work", path: "/work" },
                { label: "Pricing Packages", path: "/pricing" },
                { label: "Contact Us", path: "/contact" },
                { label: "Start a Project", path: "/start-a-project" },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="inline-block text-[#E8F7EE]/80 hover:text-[#00D285] transition-colors py-0.5 cursor-pointer text-left"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Regional Service Areas */}
          <div className="sm:col-span-1 md:col-span-3 lg:col-span-2 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00D285] font-bold block">
              Regions Served
            </span>
            <ul className="space-y-2 text-xs font-sans text-[#A4CBB7]">
              <li>
                <a
                  href="/website-development-siliguri"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/website-development-siliguri");
                  }}
                  className="hover:text-[#00D285] transition-colors text-left cursor-pointer inline-block py-0.5"
                >
                  Siliguri &amp; North Bengal
                </a>
              </li>
              <li>
                <a
                  href="/ecommerce-website-development-siliguri"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/ecommerce-website-development-siliguri");
                  }}
                  className="hover:text-[#00D285] transition-colors text-left cursor-pointer inline-block py-0.5"
                >
                  E-commerce in Siliguri
                </a>
              </li>
              <li>
                <a
                  href="/website-development-sikkim"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/website-development-sikkim");
                  }}
                  className="hover:text-[#00D285] transition-colors text-left cursor-pointer inline-block py-0.5"
                >
                  Sikkim &amp; Gangtok
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Governance */}
          <div className="sm:col-span-1 md:col-span-3 lg:col-span-2 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00D285] font-bold block">
              Legal &amp; Terms
            </span>
            <ul className="space-y-2 text-xs font-sans text-[#A4CBB7]">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/privacy-policy");
                  }}
                  className="hover:text-white transition-colors text-left cursor-pointer inline-block"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-and-conditions"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/terms-and-conditions");
                  }}
                  className="hover:text-white transition-colors text-left cursor-pointer inline-block"
                >
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a
                  href="/cancellation-refund"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/cancellation-refund");
                  }}
                  className="hover:text-white transition-colors text-left cursor-pointer inline-block"
                >
                  Cancellation / Refund
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact & Social */}
          <div className="sm:col-span-1 md:col-span-3 lg:col-span-2 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00D285] font-bold block">
              Connect
            </span>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <a
                  href="https://wa.me/918509332038"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#E8F7EE]/80 hover:text-[#00D285] transition-colors"
                >
                  <MessageCircle size={14} />
                  <span>WhatsApp</span>
                  <ArrowUpRight size={11} className="opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:zivdevofficial@gmail.com"
                  className="flex items-center gap-2 text-[#E8F7EE]/80 hover:text-[#00D285] transition-colors"
                >
                  <Mail size={14} />
                  <span>Email</span>
                  <ArrowUpRight size={11} className="opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/zivdevofficial?stkn=dDVtNHN6OGVrbHZ4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#E8F7EE]/80 hover:text-[#00D285] transition-colors"
                >
                  <Instagram size={14} />
                  <span>Instagram</span>
                  <ArrowUpRight size={11} className="opacity-60" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#A4CBB7]/60">
          <p>© {new Date().getFullYear()} ZIVDEV. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#E8F7EE] hover:text-[#00D285] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
