import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

/**
 * Section 9: About Sky Work Construction
 * Two-column layout immediately following the Statistics panel.
 */
export default function AboutSection() {
  return (
    <section className="section-pad bg-sand">
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Large Architectural / Construction Photograph */}
          <div className="lg:col-span-6">
            <div
              data-clip-lift
              className="relative aspect-[16/11] w-full rounded-card overflow-hidden bg-navy shadow-soft border border-line"
            >
              <img
                src="/images/optimized/construction-site.webp"
                alt="Sky Work Construction site engineering and residential quality in Bhubaneswar"
                width={1024}
                height={683}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right: Eyebrow, Heading, Short Intro, 3 Strengths, About Button */}
          <div data-lift-up className="lg:col-span-6 space-y-6">
            <div className="eyebrow text-navy-700 flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>About Sky Work Construction</span>
            </div>

            <h2 className="font-display font-semibold text-navy">
              RCC Duplex Villas &amp; Demarcated Plots in Bhubaneswar
            </h2>

            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {COMPANY_INFO.whoAreWe}
            </p>

            {/* Three Key Company Strengths */}
            <ul className="divide-y divide-line border-y border-line">
              {COMPANY_INFO.aboutStrengths.map((strength, idx) => (
                <li key={idx} className="py-3.5 flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-gold/15 text-navy flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-gold" />
                  </span>
                  <span className="text-sm font-medium text-ink">{strength}</span>
                </li>
              ))}
            </ul>

            <div className="pt-1">
              <Link
                href="/about"
                className="btn-gold-shine inline-flex items-center gap-2 px-7 py-3.5 rounded-pill text-sm font-bold shadow-soft transition-all duration-300"
              >
                <span>About Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
