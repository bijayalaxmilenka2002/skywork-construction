import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Map as MapIcon } from "lucide-react";
import { GALLERY_PROJECT_GROUPS } from "@/data/gallery";
import { useLiveGalleryGroups } from "@/utils/useLiveCatalog";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";
import LightboxModal from "@/components/ui/LightboxModal";
import ProjectGalleryGroup from "@/sections/gallery/ProjectGalleryGroup";

/**
 * Project-wise & Section-wise Architectural Gallery for the Homepage.
 */
export default function GallerySection({ onOpenEnquiry }) {
  const [activeProject, setActiveProject] = useState("skywork-gravity");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const liveGroups = useLiveGalleryGroups(GALLERY_PROJECT_GROUPS);
  const liveItems = liveGroups.flatMap((g) => g.sections.flatMap((s) => s.items));

  const visibleGroups =
    activeProject === "all"
      ? liveGroups
      : liveGroups.filter((g) => g.slug === activeProject);

  const handleOpenImage = (selectedItem) => {
    const idx = liveItems.findIndex((item) => item.id === selectedItem.id);
    setActiveIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  return (
    <SectionContainer id="gallery" bg="white" className="overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
        <SectionHeader
          eyebrow="Visual Archive"
          title="Project-Wise Gallery"
          description="Browse exterior elevations, community spaces, floor plans, and plotting layouts organized clearly by project and section."
          className="max-w-2xl"
        />

        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-navy-700 shrink-0 group transition-colors duration-200"
        >
          <span>Open full gallery</span>
          <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform duration-200" />
        </Link>
      </div>

      {/* User-Friendly Project Switcher */}
      <div
        className="flex flex-wrap items-center gap-2.5 mb-7"
        role="tablist"
        aria-label="Filter homepage gallery by project"
      >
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
                  : "bg-sand text-ink border border-line hover:border-navy"
              }`}
            >
              <Icon className="w-4 h-4 text-gold" />
              <span>
                {group.number} · {group.name}
              </span>
              <span
                className={`text-[11px] px-2 py-0.5 rounded-pill ${
                  isSelected ? "bg-white/15 text-white" : "bg-white text-muted border border-line"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          role="tab"
          aria-selected={activeProject === "all"}
          onClick={() => setActiveProject("all")}
          className={`px-5 py-2.5 rounded-pill text-xs sm:text-sm font-semibold transition-colors ${
            activeProject === "all"
              ? "bg-navy text-white shadow-soft"
              : "bg-sand text-ink border border-line hover:border-navy"
          }`}
        >
          Both Projects ({liveItems.length})
        </button>
      </div>

      {/* Project & Section Showcase */}
      <div className="space-y-8">
        {visibleGroups.map((group) => (
          <ProjectGalleryGroup
            key={group.slug}
            group={group}
            compactHeader
            initialSection={
              group.slug === "skywork-gravity" && activeProject === "skywork-gravity"
                ? "gravity-exteriors"
                : "all"
            }
            onOpenImage={handleOpenImage}
            onOpenEnquiry={onOpenEnquiry}
          />
        ))}
      </div>

      <LightboxModal
        isOpen={lightboxOpen}
        images={liveItems}
        currentIndex={activeIndex}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setActiveIndex}
      />
    </SectionContainer>
  );
}
