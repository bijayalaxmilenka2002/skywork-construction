import { useEffect, useState } from "react";
import { ArrowRight, Building2, Calendar, Layers, Map as MapIcon, MapPin, Maximize2 } from "lucide-react";
import ActionButton from "@/components/ui/ActionButton";
import GalleryTileCard from "./GalleryTileCard";

export default function ProjectGalleryGroup({
  group,
  onOpenImage,
  onOpenEnquiry,
  initialSection = "all",
  compactHeader = false,
}) {
  const [activeSectionId, setActiveSectionId] = useState(initialSection);

  useEffect(() => {
    setActiveSectionId(initialSection);
  }, [initialSection]);
  const isPlotting = group.division === "Plotting";
  const hasMultipleSections = group.sections.length > 1;

  const visibleSections =
    activeSectionId === "all"
      ? group.sections
      : group.sections.filter((sec) => sec.id === activeSectionId);

  const totalCount = group.sections.reduce((sum, s) => sum + s.items.length, 0);

  return (
    <div className="bg-sand-alt/65 rounded-[14px] border border-line p-5 sm:p-7 space-y-6">
      {/* Project Identity Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-line">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-pill bg-navy text-white text-[10px] font-bold uppercase tracking-[0.14em]">
              {group.number} · {group.division}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
              <MapPin className="w-3.5 h-3.5 text-gold" />
              <span>{group.location}</span>
            </span>
          </div>

          <h3 className={`font-display font-semibold text-navy ${compactHeader ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"}`}>
            {group.name}
          </h3>
          <p className="text-xs sm:text-sm text-muted max-w-2xl leading-relaxed">{group.summary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <span className="px-3 py-1.5 rounded-pill bg-white border border-line text-xs font-semibold text-navy">
            {totalCount} {totalCount === 1 ? "Asset" : "Assets"}
          </span>
          <ActionButton variant="outline" size="sm" href={group.href}>
            <span>View Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </ActionButton>
        </div>
      </div>

      {/* Section Filter Tabs inside multi-section projects (e.g. Skywork Gravity) */}
      {hasMultipleSections && (
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={`${group.name} gallery sections`}>
          <button
            type="button"
            role="tab"
            aria-selected={activeSectionId === "all"}
            onClick={() => setActiveSectionId("all")}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-pill text-xs font-semibold transition-colors ${
              activeSectionId === "all"
                ? "bg-navy text-white shadow-soft"
                : "bg-white text-ink border border-line hover:border-navy"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-gold" />
            <span>All Sections ({totalCount})</span>
          </button>

          {group.sections.map((sec) => {
            const isSelected = activeSectionId === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSectionId(sec.id)}
                className={`px-4 py-1.5 rounded-pill text-xs font-semibold transition-colors ${
                  isSelected
                    ? "bg-navy text-white shadow-soft"
                    : "bg-white text-ink border border-line hover:border-navy"
                }`}
              >
                {sec.title} ({sec.items.length})
              </button>
            );
          })}
        </div>
      )}

      {/* Plotting Dedicated Uncropped Layout + Info Split */}
      {isPlotting && visibleSections[0]?.items[0] ? (
        (() => {
          const item = visibleSections[0].items[0];
          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5">
                <div
                  onClick={() => onOpenImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenImage(item);
                    }
                  }}
                  className="group relative aspect-[3/4] max-w-sm mx-auto lg:max-w-none w-full rounded-card overflow-hidden bg-[#182717] border border-line shadow-soft hover:shadow-lift cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={`${item.title} – ${group.name}`}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-navy border border-white/20 text-white text-xs font-semibold shadow-soft">
                    <Maximize2 className="w-3.5 h-3.5 text-gold" />
                    <span>Zoom Layout</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-card p-6 border border-line shadow-soft flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-gold">
                    <MapIcon className="w-4 h-4" />
                    <span>{visibleSections[0].title}</span>
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-navy">{item.title}</h4>
                  <p className="text-sm text-muted leading-relaxed">{visibleSections[0].subtitle}</p>

                  {group.specs && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                      {group.specs.map((sp) => (
                        <div key={sp.label} className="p-3.5 rounded-card bg-sand border border-line space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-navy-700 block">
                            {sp.label}
                          </span>
                          <span className="text-xs font-semibold text-navy block">{sp.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-line flex flex-wrap gap-3">
                  {onOpenEnquiry && (
                    <ActionButton onClick={() => onOpenEnquiry(group.name)}>
                      <Calendar className="w-4 h-4" />
                      <span>Book Plotting Visit</span>
                    </ActionButton>
                  )}
                  <ActionButton variant="outline" href={group.href}>
                    <Building2 className="w-4 h-4" />
                    <span>Plot Dimensions &amp; Specs</span>
                  </ActionButton>
                </div>
              </div>
            </div>
          );
        })()
      ) : (
        /* Section-by-Section Grids for Residential Project */
        <div className="space-y-8">
          {visibleSections.map((sec) => (
            <div key={sec.id} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-line pb-3">
                <div>
                  <h4 className="font-display text-lg sm:text-xl font-semibold text-navy">
                    {sec.title}
                  </h4>
                  <p className="text-xs text-muted mt-0.5">{sec.subtitle}</p>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-navy bg-white px-3 py-1 rounded-pill border border-line self-start sm:self-auto shrink-0">
                  {sec.items.length} Items
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {sec.items.map((item) => (
                  <GalleryTileCard
                    key={item.id}
                    item={item}
                    onSelect={() => onOpenImage(item)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
