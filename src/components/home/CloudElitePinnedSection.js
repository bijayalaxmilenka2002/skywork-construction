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
  Home,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Car,
} from "lucide-react";
import { CLOUD_ELITE_FEATURED } from "@/data/companyData";
import { initCloudElitePinned } from "@/utils/animations";
import BrochureGateModal from "@/components/ui/BrochureGateModal";
import LightboxModal from "@/components/ui/LightboxModal";

export default function CloudElitePinnedSection({ onOpenEnquiry }) {
  const sectionRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showLiveMap, setShowLiveMap] = useState(false);

  useEffect(() => {
    const cleanup = initCloudElitePinned(sectionRef.current);
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  const iconMap = {
    road: Car,
    shopping: ShoppingBag,
    building: Building2,
    train: Train,
    school: GraduationCap,
  };

  const photos = CLOUD_ELITE_FEATURED.gallery;
  const currentPhoto = photos[activePhoto] || photos[0];

  const handlePrevPhoto = () => {
    setActivePhoto((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = () => {
    setActivePhoto((prev) => (prev + 1) % photos.length);
  };

  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Janla+NH+16+Bhubaneswar+Odisha";

  return (
    <section
      id="cloud-elite"
      ref={sectionRef}
      className="section-pad bg-sand border-y border-line overflow-hidden"
    >
      <div className="container-arch space-y-8">
        {/* Top Row: Title + Starting Price Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2.5" data-lift-up>
            <div className="eyebrow text-navy-700 flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>Featured Project</span>
            </div>
            <h2 className="font-display font-semibold text-navy">
              Cloud Elite — Janla, Bhubaneswar
            </h2>
            <p className="text-sm sm:text-base text-ink/90 font-medium">
              {CLOUD_ELITE_FEATURED.summaryLine}
            </p>
          </div>

          <div className="lg:col-span-5" data-lift-up>
            <div className="bg-white rounded-[12px] p-4 sm:p-5 border border-line shadow-soft flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-sand flex items-center justify-center shrink-0 border border-line">
                <Building2 className="w-6 h-6 text-gold" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-[0.14em] font-semibold text-muted block">
                  Starting Price
                </span>
                <span className="font-display text-lg sm:text-xl font-semibold text-navy block truncate">
                  {CLOUD_ELITE_FEATURED.startingPrice}
                </span>
                <span className="text-[11px] text-muted block mt-0.5">
                  ORERA: {CLOUD_ELITE_FEATURED.reraNumber}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row: 7-Col Gallery + 5-Col Key Landmarks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Left 7 Columns: Main Photo + 4 Thumbnails With Circular Nav Arrows */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="relative aspect-[16/10] lg:flex-1 lg:min-h-[340px] w-full rounded-[12px] overflow-hidden bg-navy shadow-soft border border-line group">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                width={currentPhoto.width}
                height={currentPhoto.height}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />

              {/* Bottom-Left Frosted Caption Pill */}
              <div className="absolute bottom-3.5 left-3.5 bg-navy/85 backdrop-blur-md text-white text-xs font-medium px-3.5 py-1.5 rounded-pill border border-white/15 inline-flex items-center gap-2">
                <Home className="w-3.5 h-3.5 text-gold" />
                <span>{currentPhoto.caption}</span>
              </div>

              {/* Bottom-Right Expand Icon */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Expand Cloud Elite gallery image"
                className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-navy/85 hover:bg-navy backdrop-blur-md text-white border border-white/20 flex items-center justify-center transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail Carousel Bar */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handlePrevPhoto}
                aria-label="Previous photo"
                className="w-9 h-9 rounded-full bg-white border border-line hover:border-navy text-navy flex items-center justify-center shadow-sm shrink-0 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-4 gap-2.5 flex-1">
                {photos.map((photo, idx) => {
                  const isActive = activePhoto === idx;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActivePhoto(idx)}
                      className={`relative aspect-[16/10] rounded-[8px] overflow-hidden border-2 transition-all ${
                        isActive
                          ? "border-gold shadow-soft opacity-100"
                          : "border-transparent opacity-70 hover:opacity-100"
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
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNextPhoto}
                aria-label="Next photo"
                className="w-9 h-9 rounded-full bg-white border border-line hover:border-navy text-navy flex items-center justify-center shadow-sm shrink-0 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Key Landmarks & Actions */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-[12px] p-6 border border-line shadow-soft flex flex-col justify-between h-full space-y-5">
              <div>
                <div className="flex items-center justify-between border-b border-line pb-3.5">
                  <h3 className="font-display text-xl font-semibold text-navy flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span>Key Landmarks</span>
                  </h3>
                  <span className="text-xs font-semibold text-navy-700">
                    {CLOUD_ELITE_FEATURED.builtUpArea.split("(")[0].trim()}
                  </span>
                </div>

                <ul className="divide-y divide-line mt-1">
                  {CLOUD_ELITE_FEATURED.landmarks.map((lm) => {
                    const Icon = iconMap[lm.icon] || Route;
                    return (
                      <li
                        key={lm.name}
                        data-ce-landmark
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-8 h-8 rounded-full bg-sand text-navy-700 border border-line flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="text-sm font-medium text-ink truncate">
                            {lm.name}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-navy bg-sand px-3 py-1 rounded-pill border border-line shrink-0 tabular-nums">
                          {lm.display}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-3">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry("Cloud Elite")}
                  className="btn-gold-shine w-full py-3.5 px-6 rounded-pill text-sm font-bold flex items-center justify-center gap-2 shadow-soft"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Cloud Elite Site Visit</span>
                </button>

                <div className="grid grid-cols-2 gap-3">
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
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-pill border border-gold text-navy hover:bg-gold/10 text-xs font-semibold transition-colors"
                  >
                    <span>Full Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gold" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Full-Width Project Location Banner */}
        <div
          data-lift-up
          className="bg-white rounded-[12px] overflow-hidden border border-line shadow-soft grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Navy Panel */}
          <div className="lg:col-span-4 bg-navy text-white p-6 sm:p-8 flex flex-col justify-center relative overflow-hidden">
            {/* Subtle Gold Architectural Skyline Watermark */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 90"
              fill="none"
              className="absolute bottom-0 right-2 w-40 h-20 text-gold/25 pointer-events-none"
            >
              <path
                d="M10 88V44H34V88M42 88V24H72V88M80 88V14H116V88M124 88V36H156V88M48 34H66M48 44H66M88 26H108M88 38H108M88 50H108"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>

            <div className="relative z-10 space-y-4">
              <div className="eyebrow text-gold flex items-center gap-2 text-[11px]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Location</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Project Location
              </h3>

              <div className="flex items-start gap-2 text-xs sm:text-sm text-white/85">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  Janla, NH-16 Corridor
                  <br />
                  Bhubaneswar, Odisha
                </span>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-pill border border-gold text-white hover:bg-gold hover:text-navy text-xs font-semibold transition-colors"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setShowLiveMap((v) => !v)}
                  className="text-[11px] font-medium text-white/75 hover:text-gold underline underline-offset-4 transition-colors"
                >
                  {showLiveMap ? "Corridor Diagram" : "Interactive Map"}
                </button>
              </div>
            </div>
          </div>

          {/* Right Corridor Map Visual / Toggleable Live Google Map */}
          <div className="lg:col-span-8 relative min-h-[250px] sm:min-h-[260px] bg-[#F5F7F2] overflow-hidden">
            {showLiveMap ? (
              <iframe
                src={CLOUD_ELITE_FEATURED.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "260px" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cloud Elite Janla Live Map"
              />
            ) : (
              <div className="relative w-full h-full min-h-[250px] sm:min-h-[260px] p-4 sm:p-6 flex items-center justify-center">
                {/* Architectural Vector Map Canvas */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 800 260"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                >
                  {/* Soft Land Zones */}
                  <rect width="800" height="260" fill="#F4F6F0" />
                  <path d="M0 0H260L190 260H0V0Z" fill="#E9EFE3" />
                  <path d="M560 0H800V160L620 260H450L560 0Z" fill="#EAF0E4" />

                  {/* Minor Connecting Roads */}
                  <path
                    d="M120 40L320 140M280 20L360 240M500 30L430 240M640 80L740 220"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M40 180C180 150 280 120 390 155"
                    stroke="#FFFFFF"
                    strokeWidth="5"
                    fill="none"
                  />

                  {/* Primary Golden NH-16 Highway Corridor */}
                  <path
                    d="M110 260C250 220 480 125 690 0"
                    stroke="#F4D06F"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M110 260C250 220 480 125 690 0"
                    stroke="#C8963E"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    fill="none"
                  />
                </svg>

                {/* Compass North Indicator */}
                <div
                  aria-hidden="true"
                  className="absolute top-3.5 right-4 flex flex-col items-center text-[10px] font-bold text-navy"
                >
                  <span>N</span>
                  <span className="w-0 h-0 border-l-[4px] border-r-[4px] border-b-[9px] border-l-transparent border-r-transparent border-b-gold mt-0.5" />
                </div>

                {/* NH-16 Highway Badge */}
                <div className="hidden sm:inline-flex items-center px-2.5 py-1 rounded bg-[#F4D06F] border border-gold text-[11px] font-bold text-navy shadow-sm absolute top-[46%] left-[56%] -translate-y-1/2">
                  NH-16
                </div>

                {/* Floating Landmark Pins (Responsive Grid on Small Mobile, Positioned on SM+) */}
                <div className="relative z-10 w-full h-full grid grid-cols-1 sm:block gap-2.5">
                  {/* Infocity-2 IT Hub */}
                  <div className="sm:absolute sm:top-[36%] sm:left-[10%] bg-white rounded-card px-3 py-2 shadow-soft border border-line inline-flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-sand text-navy-700 flex items-center justify-center shrink-0">
                      <Building2 className="w-3.5 h-3.5" />
                    </span>
                    <div className="text-xs leading-tight">
                      <div className="font-bold text-navy">Infocity-2 IT Hub</div>
                      <div className="text-[11px] text-muted">(3 km)</div>
                    </div>
                  </div>

                  {/* Cloud Elite Center Pin */}
                  <div className="sm:absolute sm:top-[28%] sm:left-[38%] inline-flex flex-col items-center">
                    <div className="bg-navy text-white rounded-card px-3.5 py-2 shadow-soft inline-flex items-center gap-2 border border-gold/40">
                      <Building2 className="w-4 h-4 text-gold shrink-0" />
                      <div className="text-xs leading-tight">
                        <div className="font-bold">Cloud Elite</div>
                        <div className="text-[11px] text-gold">Janla</div>
                      </div>
                    </div>
                    <span className="hidden sm:flex w-4 h-4 rounded-full bg-gold border-2 border-navy mt-1 shadow-sm" />
                  </div>

                  {/* DN Regalia Mall */}
                  <div className="sm:absolute sm:top-[12%] sm:right-[18%] bg-white rounded-card px-3 py-2 shadow-soft border border-line inline-flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-sand text-navy-700 flex items-center justify-center shrink-0">
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </span>
                    <div className="text-xs leading-tight">
                      <div className="font-bold text-navy">DN Regalia Mall</div>
                      <div className="text-[11px] text-muted">(3 km)</div>
                    </div>
                  </div>

                  {/* Khordha Railway Station */}
                  <div className="sm:absolute sm:bottom-[14%] sm:right-[10%] bg-white rounded-card px-3 py-2 shadow-soft border border-line inline-flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-sand text-navy-700 flex items-center justify-center shrink-0">
                      <Train className="w-3.5 h-3.5" />
                    </span>
                    <div className="text-xs leading-tight">
                      <div className="font-bold text-navy">Khordha Railway Station</div>
                      <div className="text-[11px] text-muted">(5 km)</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <BrochureGateModal
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        projectName="Cloud Elite"
        brochureUrl={CLOUD_ELITE_FEATURED.brochureUrl}
      />

      <LightboxModal
        isOpen={lightboxOpen}
        images={photos.map((p) => ({
          image: p.src,
          title: p.caption,
          desc: p.alt,
          category: "Cloud Elite",
        }))}
        currentIndex={activePhoto}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setActivePhoto}
      />
    </section>
  );
}
