import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Train,
  Building2,
  ShoppingBag,
  GraduationCap,
  Download,
  Calendar,
  ArrowRight,
  Route,
} from "lucide-react";
import { CLOUD_ELITE_FEATURED } from "@/data/companyData";
import { initCloudElitePinned } from "@/utils/animations";
import BrochureGateModal from "@/components/ui/BrochureGateModal";

export default function CloudElitePinnedSection({ onOpenEnquiry }) {
  const sectionRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [brochureOpen, setBrochureOpen] = useState(false);

  useEffect(() => {
    const cleanup = initCloudElitePinned(sectionRef.current);
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  const iconMap = {
    road: Route,
    shopping: ShoppingBag,
    building: Building2,
    train: Train,
    school: GraduationCap,
  };

  const currentPhoto = CLOUD_ELITE_FEATURED.gallery[activePhoto];

  return (
    <section
      id="cloud-elite"
      ref={sectionRef}
      className="section-pad bg-sand-alt border-y border-line overflow-hidden"
    >
      <div className="container-arch">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-8 space-y-3" data-lift-up>
            <div className="eyebrow text-navy-700 flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>Featured Project</span>
            </div>
            <h2 className="font-display font-semibold text-navy">
              Cloud Elite — Janla, Bhubaneswar
            </h2>
            <p className="text-sm sm:text-base text-ink font-medium">
              {CLOUD_ELITE_FEATURED.summaryLine}
            </p>
          </div>

          <div
            data-lift-up
            className="lg:col-span-4 lg:text-right space-y-1 bg-white rounded-card p-4 border border-line shadow-soft"
          >
            <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-muted block">
              Starting Price
            </span>
            <span className="font-display text-lg font-semibold text-navy block">
              {CLOUD_ELITE_FEATURED.startingPrice}
            </span>
            <span className="text-[11px] text-muted block">
              ORERA: {CLOUD_ELITE_FEATURED.reraNumber}
            </span>
          </div>
        </div>

        {/* Main 12-Col Pinned Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Columns: Rising/Zooming Architectural Gallery + Embedded Map */}
          <div className="lg:col-span-7 space-y-5">
            <div className="relative aspect-[16/10] w-full rounded-card overflow-hidden bg-navy shadow-soft border border-line">
              <img
                data-ce-media
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                width={currentPhoto.width}
                height={currentPhoto.height}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-3 left-3 bg-navy/85 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-pill">
                {currentPhoto.caption}
              </div>
            </div>

            {/* Gallery Thumbnails Switcher */}
            <div className="grid grid-cols-3 gap-3">
              {CLOUD_ELITE_FEATURED.gallery.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setActivePhoto(idx)}
                  className={`relative aspect-[16/10] rounded-card overflow-hidden border-2 transition-all ${
                    activePhoto === idx
                      ? "border-gold shadow-soft"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Embedded Janla Map */}
            <div className="rounded-card overflow-hidden border border-line bg-white shadow-soft">
              <div className="px-4 py-2.5 border-b border-line flex items-center justify-between text-xs">
                <span className="font-semibold text-navy flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-gold" />
                  Janla, NH-16 Corridor Map
                </span>
                <span className="text-muted">50m from NH-16</span>
              </div>
              <div className="h-44 sm:h-52 w-full">
                <iframe
                  src={CLOUD_ELITE_FEATURED.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Cloud Elite Janla Location Map"
                />
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Floating Landmark Icon Rows + Gated Brochure + Single CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div
              data-float
              className="bg-white rounded-card p-6 border border-line shadow-soft space-y-4"
            >
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h3 className="font-display text-xl font-semibold text-navy">
                  Key Landmarks
                </h3>
                <span className="text-xs font-semibold text-navy-700">
                  {CLOUD_ELITE_FEATURED.builtUpArea.split("(")[0].trim()}
                </span>
              </div>

              <ul className="divide-y divide-line">
                {CLOUD_ELITE_FEATURED.landmarks.map((lm) => {
                  const Icon = iconMap[lm.icon] || MapPin;
                  return (
                    <li
                      key={lm.name}
                      data-ce-landmark
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-full bg-sand-alt text-navy flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-navy-700" />
                        </span>
                        <span className="text-sm font-medium text-ink truncate">
                          {lm.name}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-navy bg-sand px-2.5 py-1 rounded-pill border border-line shrink-0 tabular-nums">
                        {lm.display}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* Brochure Download (Name + Phone Gate) & One Primary CTA */}
              <div className="pt-3 space-y-3 border-t border-line">
                <button
                  type="button"
                  data-magnetic
                  onClick={() => onOpenEnquiry("Cloud Elite")}
                  className="btn-gold-shine w-full py-3.5 px-6 rounded-pill text-sm font-bold flex items-center justify-center gap-2 shadow-soft"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Cloud Elite Site Visit</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setBrochureOpen(true)}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-pill border border-navy text-navy hover:bg-navy hover:text-white text-xs font-semibold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Brochure PDF</span>
                  </button>
                  <Link
                    href="/projects/cloud-elite"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-pill border border-line text-ink hover:border-navy text-xs font-semibold transition-colors"
                  >
                    <span>Full Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gold" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BrochureGateModal
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        projectName="Cloud Elite"
        brochureUrl={CLOUD_ELITE_FEATURED.brochureUrl}
      />
    </section>
  );
}
