import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowRight, Instagram, Youtube, ExternalLink, ShieldCheck } from "lucide-react";
import { COMPANY_INFO, PROJECTS } from "@/data/companyData";

export default function Footer({ onOpenEnquiry }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-slate-800/80">
          {/* Column 1: Brand & Identity */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center space-x-3">
              <div className="relative h-12 w-12 rounded-lg bg-white/10 p-1">
                <Image
                  src="/images/logo/logo-main.png"
                  alt="Sky Work Construction"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-extrabold text-xl text-white tracking-tight">
                  SKY WORK
                </span>
                <span className="block text-[11px] font-semibold text-brand-400 uppercase tracking-widest">
                  CONSTRUCTION
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed font-normal">
              {COMPANY_INFO.tagline}
            </p>

            <p className="text-xs text-slate-400 leading-relaxed">
              Bhubaneswar’s trusted housing partner delivering premium, modern, Vastu-compliant duplex villas and luxury residential communities with 100% transparency.
            </p>

            {/* Social Links */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-brand-600 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-red-600 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20Sky%20Work%20Construction,%20I%20am%20interested%20in%20your%20residential%20projects.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="WhatsApp"
              >
                <span className="text-xs font-bold">WA</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-brand-500/30 pb-2 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-brand-400 transition-colors flex items-center space-x-2">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-500" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-400 transition-colors flex items-center space-x-2">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-500" />
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-brand-400 transition-colors flex items-center space-x-2">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-500" />
                  <span>Projects Portfolio</span>
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-brand-400 transition-colors flex items-center space-x-2">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-500" />
                  <span>Architectural Gallery</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-400 transition-colors flex items-center space-x-2">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-500" />
                  <span>Contact Us</span>
                </Link>
              </li>
              <li>
                <button
                  onClick={onOpenEnquiry}
                  className="hover:text-brand-400 transition-colors flex items-center space-x-2 text-left"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-brand-500" />
                  <span>Book Site Inspection</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Featured Projects */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-brand-500/30 pb-2 inline-block">
              Residential Projects
            </h3>
            <ul className="space-y-3 text-sm">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group block hover:text-white transition-colors"
                  >
                    <div className="font-semibold text-slate-200 group-hover:text-brand-400 flex items-center justify-between">
                      <span>{project.name}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-brand-300">
                        {project.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 group-hover:text-slate-400">
                      {project.location.split("(")[0]}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-brand-500/30 pb-2 inline-block">
              Bhubaneswar Office
            </h3>

            <div className="space-y-3.5 text-sm">
              <div className="flex items-start space-x-3 text-slate-300">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-1" />
                <span className="leading-relaxed text-xs">
                  {COMPANY_INFO.address}
                </span>
              </div>

              <div className="flex items-center space-x-3 text-slate-300">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <div className="text-xs">
                  <a
                    href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, "")}`}
                    className="block hover:text-brand-400 transition-colors"
                  >
                    {COMPANY_INFO.phones[0]}
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.phones[1].replace(/\s+/g, "")}`}
                    className="block text-slate-400 hover:text-brand-400 transition-colors"
                  >
                    {COMPANY_INFO.phones[1]}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-slate-300">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.primaryEmail}`}
                  className="hover:text-brand-400 transition-colors text-xs"
                >
                  {COMPANY_INFO.primaryEmail}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={COMPANY_INFO.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-semibold text-brand-400 hover:text-white bg-slate-800/80 hover:bg-brand-600 px-3.5 py-2 rounded-md transition-colors"
              >
                <span>Download Cloud Elite Brochure</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Policies */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <div>
            © {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <span>Modern Architectural Luxury</span>
            <span>•</span>
            <span>Bhubaneswar, Odisha</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
