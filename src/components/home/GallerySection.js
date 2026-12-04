import { useState } from "react";
import Link from "next/link";
import { Maximize2, ArrowRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/companyData";
import LightboxModal from "@/components/ui/LightboxModal";

/**
 * Architectural Bento Gallery:
 * - Asymmetrical bento composition (Row 1: 7+5 split, Row 2: 5+7 split, Row 3: 4-col strip)
 * - Breaks repetition with the preceding 3-col blog row.
 */
export default function GallerySection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openItem = (idx) => {
    setActiveIndex(idx);
    setLightboxOpen(true);
  };

  const renderTile = (item, idx, containerClasses) => (
    <div
      key={item.id}
      onClick={() => openItem(idx)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openItem(idx);
        }
      }}
      className={`group relative w-full rounded-card overflow-hidden bg-navy shadow-soft border border-line cursor-pointer transition-shadow duration-200 hover:shadow-lift ${containerClasses}`}
    >
      <img
        src={item.image}
        alt={`${item.title} – ${item.project}`}
        width={item.width}
        height={item.height}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-200" />

      <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-navy/85 text-white border border-white/20 flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
        <Maximize2 className="w-3.5 h-3.5" />
      </span>

      <div className="absolute bottom-3.5 left-4 right-4 text-white">
        <div className="text-[10px] uppercase tracking-[0.14em] text-gold font-semibold">
          {item.project}
        </div>
        <h3 className="font-display text-base font-semibold text-white leading-snug">
          {item.title}
        </h3>
      </div>
    </div>
  );

  const leadItem = GALLERY_ITEMS[0];
  const stackItems = GALLERY_ITEMS.slice(1, 3);
  const midItems = GALLERY_ITEMS.slice(3, 5);
  const bottomStrip = GALLERY_ITEMS.slice(5, 9);

  return (
    <section id="gallery" className="section-pad bg-white overflow-hidden">
      <div className="container-arch">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-xl">
            <div className="eyebrow text-navy-700 flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>Visual Archive</span>
            </div>
            <h2 className="font-display font-semibold text-navy">
              Architectural Gallery
            </h2>
            <p className="text-sm sm:text-base text-muted">
              Site elevations, 30-foot paved streets, clubhouse views, and master layouts from Skywork Gravity and Skywork Nilakantha.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-navy-700 shrink-0 group transition-colors duration-200"
          >
            <span>Open full gallery</span>
            <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        <div className="space-y-4 sm:space-y-5">
          {/* Row 1 Bento: 7 Cols Hero Frame + 5 Cols 2 Stacked Frames */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {leadItem && (
              <div className="md:col-span-7 flex">
                {renderTile(leadItem, 0, "aspect-[16/10] md:aspect-auto md:min-h-[376px]")}
              </div>
            )}
            <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4 sm:gap-5">
              {stackItems.map((item, i) =>
                renderTile(item, i + 1, "aspect-[16/10] md:min-h-[178px]")
              )}
            </div>
          </div>

          {/* Row 2 Bento: Asymmetrical 5 + 7 Split */}
          {midItems.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {midItems[0] && (
                <div className="md:col-span-5">
                  {renderTile(midItems[0], 3, "aspect-[16/10] md:h-64")}
                </div>
              )}
              {midItems[1] && (
                <div className="md:col-span-7">
                  {renderTile(midItems[1], 4, "aspect-[16/10] md:h-64")}
                </div>
              )}
            </div>
          )}

          {/* Row 3 Strip: 4 Compact Landscape Tiles */}
          {bottomStrip.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {bottomStrip.map((item, i) =>
                renderTile(item, i + 5, "aspect-[16/10]")
              )}
            </div>
          )}
        </div>
      </div>

      <LightboxModal
        isOpen={lightboxOpen}
        images={GALLERY_ITEMS}
        currentIndex={activeIndex}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setActiveIndex}
      />
    </section>
  );
}
