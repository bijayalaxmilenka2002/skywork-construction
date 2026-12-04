import { useEffect, useRef, useState } from "react";
import { Building2, ShoppingBag, Train } from "lucide-react";
import { FEATURED_PROJECT, FEATURED_PROJECT_LOCATION_BANNER } from "@/data/projects";
import { initCloudElitePinned } from "@/utils/animations";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";
import BrochureGateModal from "@/components/ui/BrochureGateModal";
import LightboxModal from "@/components/ui/LightboxModal";
import LocationCorridorBanner from "@/components/ui/LocationCorridorBanner";
import FeaturedProjectGallery from "./FeaturedProjectGallery";
import FeaturedProjectLandmarksCard from "./FeaturedProjectLandmarksCard";

const BANNER_ICON_MAP = {
  building: Building2,
  shopping: ShoppingBag,
  train: Train,
};

export default function FeaturedProject({ onOpenEnquiry }) {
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

  const photos = FEATURED_PROJECT.gallery;

  const handlePrevPhoto = () => {
    setActivePhoto((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = () => {
    setActivePhoto((prev) => (prev + 1) % photos.length);
  };

  return (
    <SectionContainer
      id="featured-project"
      ref={sectionRef}
      bg="sand"
      className="border-y border-line overflow-hidden"
      containerClassName="space-y-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7" data-lift-up>
          <SectionHeader
            eyebrow="Featured Residential Project"
            title="Skywork Gravity — Gohira Chak, Bhubaneswar"
            description={FEATURED_PROJECT.summaryLine}
            className="space-y-2.5 [&>p]:text-ink/90 [&>p]:font-medium"
          />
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
        <FeaturedProjectGallery
          photos={photos}
          activePhoto={activePhoto}
          onSelectPhoto={setActivePhoto}
          onPrev={handlePrevPhoto}
          onNext={handleNextPhoto}
          onExpand={() => setLightboxOpen(true)}
        />

        <FeaturedProjectLandmarksCard
          project={FEATURED_PROJECT}
          onOpenEnquiry={onOpenEnquiry}
          onOpenBrochure={() => setBrochureOpen(true)}
        />
      </div>

      <LocationCorridorBanner
        eyebrow={FEATURED_PROJECT_LOCATION_BANNER.eyebrow}
        title={FEATURED_PROJECT_LOCATION_BANNER.title}
        addressLines={FEATURED_PROJECT_LOCATION_BANNER.addressLines}
        googleMapsUrl={FEATURED_PROJECT_LOCATION_BANNER.googleMapsUrl}
        mapEmbedUrl={FEATURED_PROJECT_LOCATION_BANNER.mapEmbedUrl}
        mapTitle={FEATURED_PROJECT_LOCATION_BANNER.mapTitle}
        highwayLabel={FEATURED_PROJECT_LOCATION_BANNER.highwayLabel}
        centerPin={FEATURED_PROJECT_LOCATION_BANNER.centerPin}
        centerIcon={Building2}
        landmarks={FEATURED_PROJECT_LOCATION_BANNER.landmarks.map((item) => ({
          icon: BANNER_ICON_MAP[item.iconKey] || Building2,
          name: item.name,
          detail: item.detail,
        }))}
      />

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
    </SectionContainer>
  );
}
