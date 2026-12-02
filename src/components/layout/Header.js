import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Menu, X, Calendar, ArrowUpRight, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";
import { trackEvent } from "@/utils/analytics";

export default function Header({ onOpenEnquiry, transparentOverHero = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastY = useRef(0);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      // Hide on scroll down (>140px), reveal on scroll up
      if (y > 140 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastY.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [router.asPath]);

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

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ];

  const isTransparent = transparentOverHero && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          hidden && !mobileMenuOpen ? "-translate-y-full" : "translate-y-0"
        } ${
          isTransparent
            ? "bg-transparent py-4"
            : "bg-navy/95 backdrop-blur-md border-b border-white/10 py-3 shadow-soft"
        }`}
      >
        <div className="container-arch flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-card bg-white p-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <img
                src="/images/optimized/logo-main.webp"
                alt="Sky Work Construction Logo"
                width={40}
                height={37}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="font-display font-semibold text-base sm:text-lg tracking-tight text-white block">
                Sky Work
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold block">
                Construction
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? router.pathname === "/"
                  : router.pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors ${
                    isActive ? "text-gold" : "text-white/90 hover:text-gold"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              onClick={() => trackEvent("call_click", { location: "header" })}
              className="text-xs font-medium text-white/85 hover:text-gold transition-colors inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <button
              data-magnetic
              onClick={() => onOpenEnquiry()}
              className="btn-gold-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-pill text-xs font-bold tracking-wide shadow-soft transition-all duration-300"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Site Visit</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => onOpenEnquiry()}
              className="btn-gold-shine text-[11px] font-bold px-3.5 py-2 rounded-pill shadow-sm"
            >
              Book Visit
            </button>
            <button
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
                    <div className="text-[10px] uppercase tracking-[0.18em] text-muted font-semibold">
                      Construction
                    </div>
                  </div>
                </div>
                <button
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
                    <Link
                      key={link.href}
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
                      <ArrowUpRight className="w-4 h-4 text-muted" />
                    </Link>
                  );
                })}
              </nav>

              <button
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
