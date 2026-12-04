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
  Car,
} from "lucide-react";
import { FEATURED_PROJECT } from "@/data/companyData";
import { initCloudElitePinned } from "@/utils/animations";
import BrochureGateModal from "@/components/ui/BrochureGateModal";
import LightboxModal from "@/components/ui/LightboxModal";
import LocationCorridorBanner from "@/components/ui/LocationCorridorBanner";

export default function FeaturedProjectSection({ onOpenEnquiry }) {
  const sectionRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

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

  const photos = FEATURED_PROJECT.gallery;
  const currentPhoto = photos[activePhoto] || photos[0];

  const handlePrevPhoto = () => {
    setActivePhoto((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = () => {
    setActivePhoto((prev) => (prev + 1) % photos.length);
  };

  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Gohira+Chak+Janla+NH+16+Bhubaneswar+Odisha";

  return (
    <section
      id="featured-project"
      ref={sectionRef}
      className="section-pad bg-sand border-y border-line overflow-hidden"
    >
      <div className="container-arch space-y-8">
        {/* Top Row: Title + Starting Price Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2.5" data-lift-up>
            <div className="eyebrow text-navy-700 flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>Featured Residential Project</span>
            </div>
            <h2 className="font-display font-semibold text-navy">
              Skywork Gravity — Gohira Chak, Bhubaneswar
            </h2>
            <p className="text-sm sm:text-base text-ink/90 font-medium">
              {FEATURED_PROJECT.summaryLine}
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
                  {FEATURED_PROJECT.startingPrice}
                </span>
                <span className="text-[11px] text-muted block mt-0.5">
                  ORERA: {FEATURED_PROJECT.reraNumber}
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
                aria-label="Expand Skywork Gravity gallery image"
                className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-navy/85 hover:bg-navy backdrop-blur-md text-white border border-white/20 flex items-center justify-center transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail Carousel Bar */}
            <div className="flex items-center gap-1.5 sm:gap-3">
              <button
                type="button"
                onClick={handlePrevPhoto}
                aria-label="Previous photo"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-line hover:border-navy text-navy flex items-center justify-center shadow-sm shrink-0 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 flex-1">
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
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-line hover:border-navy text-navy flex items-center justify-center shadow-sm shrink-0 transition-colors"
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
                    {FEATURED_PROJECT.builtUpArea.split("(")[0].trim()}
                  </span>
                </div>

                <ul className="divide-y divide-line mt-1">
                  {FEATURED_PROJECT.landmarks.map((lm) => {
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
                  onClick={() => onOpenEnquiry(FEATURED_PROJECT.name)}
                  className="btn-gold-shine w-full py-3.5 px-6 rounded-pill text-sm font-bold flex items-center justify-center gap-2 shadow-soft"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Skywork Gravity Visit</span>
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
                    href="/projects/skywork-gravity"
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
        <LocationCorridorBanner
          eyebrow="Location"
          title="Project Location"
          addressLines={["Gohira Chak, NH-16 Corridor", "Bhubaneswar, Odisha"]}
          googleMapsUrl={googleMapsUrl}
          mapEmbedUrl="https://www.google.com/maps?q=Gohira+Chak+Bhubaneswar+Odisha&t=m&z=15&output=embed&iwloc=near"
          mapTitle="Skywork Gravity Gohira Chak Live Map"
          highwayLabel="NH-16"
          centerPin={{ name: "Skywork Gravity", sub: "Gohira Chak" }}
          centerIcon={Building2}
          landmarks={[
            { icon: Building2, name: "Infocity-2 IT Hub", detail: "(3.5 km)" },
            { icon: ShoppingBag, name: "DN Regalia Mall", detail: "(3.5 km)" },
            { icon: Train, name: "Khordha Railway Station", detail: "(5.2 km)" },
          ]}
        />
      </div>

      <BrochureGateModal
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        projectName={FEATURED_PROJECT.name}
        brochureUrl={FEATURED_PROJECT.brochureUrl}
      />

      <LightboxModal
        isOpen={lightboxOpen}
        images={photos.map((p) => ({
          image: p.src,
          title: p.caption,
          desc: p.alt,
          category: FEATURED_PROJECT.name,
        }))}
        currentIndex={activePhoto}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setActivePhoto}
      />
    </section>
  );
}
