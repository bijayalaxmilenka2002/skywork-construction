import { useState } from "react";
import { Building2, Layers, Map as MapIcon } from "lucide-react";
import Layout from "@/components/layout/Layout";
import PageHeroBanner from "@/components/ui/PageHeroBanner";
import SectionContainer from "@/components/ui/SectionContainer";
import LightboxModal from "@/components/ui/LightboxModal";
import EnquirySection from "@/components/home/EnquirySection";
import ProjectGalleryGroup from "@/sections/gallery/ProjectGalleryGroup";
import { GALLERY_PROJECT_GROUPS } from "@/data/gallery";
import { useLiveGalleryGroups } from "@/utils/useLiveCatalog";
import { PAGE_BREADCRUMBS } from "@/data/navigation";

export default function GalleryPage() {
  const [activeProject, setActiveProject] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const liveGroups = useLiveGalleryGroups(GALLERY_PROJECT_GROUPS);
  const liveItems = liveGroups.flatMap((g) => g.sections.flatMap((s) => s.items));

  const visibleGroups =
    activeProject === "all"
      ? liveGroups
      : liveGroups.filter((g) => g.slug === activeProject);

  const handleOpenImage = (selectedItem) => {
    const idx = liveItems.findIndex((item) => item.id === selectedItem.id);
    setActiveImageIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  return (
    <Layout
      title="Project-Wise Gallery – Skywork Gravity & Skywork Nilakantha"
      description="Explore section-wise exterior elevations, community amenities, floor plans, construction milestones, and plotting layouts for Skywork Gravity and Skywork Nilakantha in Bhubaneswar."
      breadcrumbs={PAGE_BREADCRUMBS.gallery}
      transparentHeader
    >
      {({ onOpenEnquiry }) => (
        <>
          <PageHeroBanner
            currentLabel="Gallery"
            eyebrow="Visual Archive"
            title="Project-Wise Architectural Gallery"
            description="Every elevation, community space, floor plan, and plotted layout grouped logically by project and section."
          />

          <SectionContainer bg="sand" className="min-h-[65vh]" containerClassName="space-y-8">
            <div
              className="flex flex-wrap items-center gap-2.5 pb-6 border-b border-line"
              role="tablist"
              aria-label="Filter visual archive by project"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeProject === "all"}
                onClick={() => setActiveProject("all")}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-pill text-xs sm:text-sm font-semibold transition-colors ${
                  activeProject === "all"
                    ? "bg-navy text-white shadow-soft"
                    : "bg-white text-ink border border-line hover:border-navy"
                }`}
              >
                <Layers className="w-4 h-4 text-gold" />
                <span>All Projects ({liveItems.length})</span>
              </button>

              {liveGroups.map((group) => {
                const isSelected = activeProject === group.slug;
                const count = group.sections.reduce((sum, s) => sum + s.items.length, 0);
                const Icon = group.division === "Plotting" ? MapIcon : Building2;
                return (
                  <button
                    key={group.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveProject(group.slug)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-pill text-xs sm:text-sm font-semibold transition-colors ${
                      isSelected
                        ? "bg-navy text-white shadow-soft"
                        : "bg-white text-ink border border-line hover:border-navy"
                    }`}
                  >
                    <Icon className="w-4 h-4 text-gold" />
                    <span>
                      {group.number} · {group.name} ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-10">
              {visibleGroups.map((group) => (
                <ProjectGalleryGroup
                  key={group.slug}
                  group={group}
                  initialSection="all"
                  onOpenImage={handleOpenImage}
                  onOpenEnquiry={onOpenEnquiry}
                />
              ))}
            </div>
          </SectionContainer>

          <LightboxModal
            isOpen={lightboxOpen}
            images={liveItems}
            currentIndex={activeImageIndex}
            onClose={() => setLightboxOpen(false)}
            onIndexChange={setActiveImageIndex}
          />

          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
