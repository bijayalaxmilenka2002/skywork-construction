import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Menu, Calendar, ArrowRight, Phone, ChevronDown } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { NAV_LINKS } from "@/data/navigation";
import { trackEvent } from "@/utils/analytics";
import ActionButton from "@/components/ui/ActionButton";
import ProjectsDropdownMenu from "./ProjectsDropdownMenu";
import MobileNavDrawer from "./MobileNavDrawer";

export default function Navbar({ onOpenEnquiry, transparentOverHero = false }) {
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

  const isTransparent = transparentOverHero && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
          isTransparent
            ? "bg-gradient-to-b from-navy/85 via-navy/45 to-transparent py-4"
            : "bg-navy border-b border-white/10 py-3 shadow-soft"
        }`}
      >
        <div className="container-arch flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 shrink-0">
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <div
                className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 overflow-hidden rounded-[8px] bg-white p-1 flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105"
                style={{ width: 44, height: 44 }}
              >
                <img
                  src="/images/optimized/logo-main.webp"
                  alt="Sky Work Construction Logo"
                  width={36}
                  height={33}
                  style={{ width: 36, height: 33, maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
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
            <span aria-hidden="true" className="hidden xl:inline-block h-7 w-px bg-white/20 ml-2" />
          </div>

          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-4 2xl:gap-6">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/" ? router.pathname === "/" : router.pathname.startsWith(link.href);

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
                        className={`relative py-1.5 text-[13px] 2xl:text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-300 ${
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
                    {projectsDropdownOpen && <ProjectsDropdownMenu />}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1.5 text-[13px] 2xl:text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-300 ${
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

          <div className="hidden xl:flex items-center gap-3 2xl:gap-4 shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              onClick={() => trackEvent("call_click", { location: "header" })}
              className="hidden 2xl:inline-flex text-sm font-medium text-white/90 hover:text-gold transition-colors items-center gap-2 whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <span aria-hidden="true" className="hidden 2xl:inline-block h-5 w-px bg-white/20" />
            <ActionButton
              onClick={() => onOpenEnquiry()}
              size="sm"
              className="tracking-wide whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Site Visit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </ActionButton>
          </div>

          <div className="xl:hidden flex items-center gap-2">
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

      <MobileNavDrawer
        isOpen={mobileMenuOpen}
        pathname={router.pathname}
        onClose={() => setMobileMenuOpen(false)}
        onOpenEnquiry={onOpenEnquiry}
      />
    </>
  );
}
