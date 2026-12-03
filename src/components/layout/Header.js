import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Menu,
  X,
  Calendar,
  ArrowRight,
  Phone,
  ChevronDown,
  Building2,
  Map as MapIcon,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";
import { trackEvent } from "@/utils/analytics";

export default function Header({ onOpenEnquiry, transparentOverHero = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProjectsDropdownOpen(false);
  }, [router.asPath]);

  useEffect(() => {
    if (!projectsDropdownOpen) return;
    const onOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProjectsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [projectsDropdownOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  const projectSubLinks = [
    {
      label: "Residential",
      desc: "Luxury Duplex Villas & Communities",
      href: "/projects?category=residential",
      icon: Building2,
    },
    {
      label: "Plotting",
      desc: "Skywork Nilakantha • Near Infocity-2",
      href: "/projects?category=plotting",
      icon: MapIcon,
    },
  ];

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects", hasDropdown: true },
    { label: "Gallery", href: "/gallery" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  const isTransparent = transparentOverHero && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isTransparent
            ? "bg-gradient-to-b from-navy/85 via-navy/45 to-transparent py-4"
            : "bg-navy/95 backdrop-blur-md border-b border-white/10 py-3 shadow-soft"
        }`}
      >
        <div className="max-w-[1420px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Left: Brand Logo + Divider */}
          <div className="flex items-center gap-4 shrink-0">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-[8px] bg-white p-1 flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/images/optimized/logo-main.webp"
                  alt="Sky Work Construction Logo"
                  width={40}
                  height={37}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <span className="font-display font-semibold text-lg sm:text-xl tracking-tight text-white block">
                  Sky Work
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-gold font-semibold block">
                  CONSTRUCTION
                </span>
              </div>
            </Link>
            <span
              aria-hidden="true"
              className="hidden xl:inline-block h-7 w-px bg-white/20 ml-2"
            />
          </div>

          {/* Center: Navigation Links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? router.pathname === "/"
                  : router.pathname.startsWith(link.href);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setProjectsDropdownOpen(true)}
                    onMouseLeave={() => setProjectsDropdownOpen(false)}
                  >
                    <div className="flex items-center gap-1">
                      <Link
                        href={link.href}
                        className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-300 ${
                          isActive ? "text-gold" : "text-white/90 hover:text-gold"
                        }`}
                      >
                        {link.label}
                        <span
                          className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gold rounded-full transition-transform duration-300 origin-left ${
                            isActive ? "scale-x-100" : "scale-x-0"
                          }`}
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setProjectsDropdownOpen((v) => !v)}
                        aria-label="Toggle projects categories"
                        aria-expanded={projectsDropdownOpen}
                        className={`p-0.5 transition-colors ${
                          isActive ? "text-gold" : "text-white/80 hover:text-gold"
                        }`}
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            projectsDropdownOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {projectsDropdownOpen && (
                      <div className="absolute left-0 top-full pt-2.5 w-64">
                        <div className="bg-navy/95 backdrop-blur-xl rounded-card border border-white/15 shadow-lift p-1.5 space-y-1">
                          {projectSubLinks.map((sub) => {
                            const Icon = sub.icon;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                className="flex items-start gap-3 p-2.5 rounded-card hover:bg-white/10 transition-colors group"
                              >
                                <span className="w-8 h-8 rounded-card bg-white/10 text-gold flex items-center justify-center shrink-0">
                                  <Icon className="w-4 h-4" />
                                </span>
                                <div className="min-w-0">
                                  <span className="block text-sm font-semibold text-white group-hover:text-gold transition-colors">
                                    {sub.label}
                                  </span>
                                  <span className="block text-[11px] text-white/65 truncate">
                                    {sub.desc}
                                  </span>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-300 ${
                    isActive ? "text-gold" : "text-white/90 hover:text-gold"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gold rounded-full transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Phone + Vertical Divider + Gold CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              onClick={() => trackEvent("call_click", { location: "header" })}
              className="text-xs sm:text-sm font-medium text-white/90 hover:text-gold transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <span aria-hidden="true" className="h-5 w-px bg-white/20" />

            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="btn-gold-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-pill text-xs font-bold tracking-wide shadow-soft transition-all duration-300"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Site Visit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="btn-gold-shine text-[11px] font-bold px-3.5 py-2 rounded-pill shadow-sm"
            >
              Book Visit
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-card text-white hover:bg-white/10 transition-colors"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Hamburger Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
        >
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-navy-900/80 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-sm bg-sand text-ink h-full shadow-lift flex flex-col justify-between overflow-y-auto p-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-line">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/optimized/logo-main.webp"
                    alt="Sky Work Construction"
                    width={36}
                    height={33}
                    className="w-9 h-9 object-contain"
                  />
                  <div>
                    <div className="font-display font-semibold text-base text-navy">
                      Sky Work
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-muted font-semibold">
                      Construction
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-card text-navy hover:bg-sand-alt transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col divide-y divide-line">
                {navLinks.map((link, idx) => {
                  const isActive =
                    link.href === "/"
                      ? router.pathname === "/"
                      : router.pathname.startsWith(link.href);
                  return (
                    <div key={link.href}>
                      <Link
                        href={link.href}
                        className={`flex items-center justify-between py-4 text-base font-semibold transition-colors ${
                          isActive ? "text-navy-700" : "text-ink hover:text-navy"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-xs font-semibold text-gold tabular-nums">
                            0{idx + 1}
                          </span>
                          <span>{link.label}</span>
                        </span>
                        <ArrowRight className="w-4 h-4 text-muted" />
                      </Link>
                      {link.hasDropdown && (
                        <div className="pl-7 pb-3 space-y-1.5">
                          {projectSubLinks.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className="flex items-center justify-between py-2 px-3 rounded-card bg-white border border-line text-xs font-semibold text-navy hover:border-navy transition-colors"
                            >
                              <span>{sub.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-gold" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="btn-gold-shine w-full flex items-center justify-center gap-2 py-3.5 rounded-pill text-sm font-bold shadow-soft"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Site Visit</span>
              </button>
            </div>

            <div className="pt-6 border-t border-line text-xs text-muted space-y-2">
              <div className="font-semibold text-navy">Rasulgarh Office</div>
              <p>{COMPANY_INFO.address}</p>
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                onClick={() => trackEvent("call_click", { location: "mobile_drawer" })}
                className="inline-flex items-center gap-1.5 text-navy font-bold"
              >
                <Phone className="w-3.5 h-3.5 text-gold" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
