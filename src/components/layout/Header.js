import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { Phone, Mail, MapPin, Menu, X, ArrowRight, Calendar } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

export default function Header({ onOpenEnquiry }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [router.asPath]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" }
  ];

  return (
    <>
      {/* Top Notification / Contact Bar */}
      <div className="bg-navy-900 text-slate-300 text-xs py-2 px-4 sm:px-8 border-b border-white/10 hidden md:block transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <a
              href={`tel:${COMPANY_INFO.primaryPhone.replace(/\s+/g, "")}`}
              className="flex items-center space-x-2 hover:text-brand-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-400" />
              <span>{COMPANY_INFO.primaryPhone}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.primaryEmail}`}
              className="flex items-center space-x-2 hover:text-brand-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-400" />
              <span>{COMPANY_INFO.primaryEmail}</span>
            </a>
            <span className="flex items-center space-x-2 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-brand-400" />
              <span>Rasulgarh, Bhubaneswar, Odisha</span>
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1.5"></span>
              {COMPANY_INFO.heroSubtitle}
            </span>
            <span className="text-slate-500">|</span>
            <a
              href={COMPANY_INFO.brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-300 hover:text-white font-medium underline underline-offset-4 transition-colors"
            >
              Download Brochure (PDF)
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "glass-nav py-3 shadow-lg shadow-black/5"
            : "bg-white/95 backdrop-blur-md py-4 border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative h-12 w-12 sm:h-14 sm:w-14 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/logo/logo-main.png"
                alt="Sky Work Construction Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div>
              <div className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-brand-600 transition-colors">
                SKY WORK
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-slate-700">
                CONSTRUCTION
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = router.pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-semibold tracking-wide transition-all relative py-1 ${
                    isActive
                      ? "text-brand-600 font-bold"
                      : "text-slate-700 hover:text-brand-600"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={onOpenEnquiry}
              className="inline-flex items-center space-x-2 bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-md shadow-brand-500/20 hover:shadow-lg hover:shadow-brand-500/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Site Visit</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={onOpenEnquiry}
              className="text-xs bg-brand-50 text-brand-600 font-bold px-3 py-2 rounded-lg border border-brand-200"
            >
              Site Visit
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white shadow-xl animate-in slide-in-from-top-4 duration-200">
            <div className="px-6 py-6 space-y-4">
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link) => {
                  const isActive = router.pathname === link.href;
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={`text-base font-semibold py-2 px-3 rounded-md transition-colors ${
                        isActive
                          ? "bg-brand-50 text-brand-600 font-bold"
                          : "text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenEnquiry();
                  }}
                  className="w-full flex items-center justify-center space-x-2 bg-brand-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-brand-700 transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Site Visit</span>
                </button>

                <div className="pt-2 text-xs text-slate-500 space-y-1 text-center">
                  <div>Plot No-1220, Satya Vihar, Rasulgarh, Bhubaneswar</div>
                  <a
                    href={`tel:${COMPANY_INFO.primaryPhone}`}
                    className="block text-brand-600 font-semibold"
                  >
                    Call: {COMPANY_INFO.primaryPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
