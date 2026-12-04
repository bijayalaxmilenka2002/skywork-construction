import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Youtube, FileCheck } from "lucide-react";
import { COMPANY_INFO, PROJECTS } from "@/data/companyData";
import { trackEvent } from "@/utils/analytics";

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-24 lg:pb-10 border-t border-white/10">
      <div className="container-arch">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Logo & Description */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-11 h-11 rounded-card bg-white p-1 flex items-center justify-center shrink-0">
                <img
                  src="/images/optimized/logo-main.webp"
                  alt="Sky Work Construction Logo"
                  width={40}
                  height={37}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-display font-semibold text-lg text-white block">
                  Sky Work Construction
                </span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-gold font-semibold block">
                  Bhubaneswar, Odisha
                </span>
              </div>
            </Link>

            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              {COMPANY_INFO.whoAreWe}
            </p>

            {/* Real Social Links Only */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-white flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-white flex items-center justify-center transition-colors duration-200"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="eyebrow text-gold">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Projects", href: "/projects" },
                { label: "Gallery", href: "/gallery" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Projects (Matches Cards Exactly) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="eyebrow text-gold">Projects</h3>
            <ul className="space-y-2.5 text-sm">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-white/85 hover:text-gold transition-colors flex items-center justify-between gap-2"
                  >
                    <span>{project.name}</span>
                    <span className="text-[11px] text-white/60">{project.status}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & RERA Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="eyebrow text-gold">Contact & RERA</h3>
            <div className="space-y-3 text-xs text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span className="leading-relaxed">{COMPANY_INFO.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                  onClick={() => trackEvent("call_click", { location: "footer" })}
                  className="hover:text-gold font-semibold transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-gold transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5 pt-1 border-t border-white/10">
                <FileCheck className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white/60">ORERA Registration</span>
                  <span className="font-semibold text-white">
                    {COMPANY_INFO.reraNumber}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <div>© 2026 Sky Work Construction. All rights reserved.</div>
          <div>N1/102, IRC Village, Bhubaneswar - 751015, Odisha</div>
        </div>
      </div>
    </footer>
  );
}
