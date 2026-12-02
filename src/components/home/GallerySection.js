import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Maximize2, ArrowRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/companyData";
import LightboxModal from "@/components/ui/LightboxModal";
import { initGalleryParallax } from "@/utils/animations";

/**
 * Floating Masonry Gallery:
 * - 3 columns on desktop drifting at slightly differing parallax speeds.
 * - Images lift out of clip-path masks on scroll.
 * - Full-screen Lightbox with fade/scale and keyboard navigation.
 */
export default function GallerySection() {
  const containerRef = useRef(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const cleanup = initGalleryParallax(containerRef.current);
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  // Partition 9 high-res images into 3 staggered masonry columns
  const cols = [
    GALLERY_ITEMS.filter((_, i) => i % 3 === 0),
    GALLERY_ITEMS.filter((_, i) => i % 3 === 1),
    GALLERY_ITEMS.filter((_, i) => i % 3 === 2),
  ];

  const openItem = (itemId) => {
    const idx = GALLERY_ITEMS.findIndex((x) => x.id === itemId);
    setActiveIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" ref={containerRef} className="section-pad bg-white overflow-hidden">
      <div className="container-arch">
        <div
          data-lift-up
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-xl">
            <div className="eyebrow text-navy-700 flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>Visual Archive</span>
            </div>
            <h2 className="font-display font-semibold text-navy">
              Architectural Gallery
            </h2>
            <p className="text-sm sm:text-base text-muted">
              Verified architectural elevations, gated streetscapes, and master plans across our Bhubaneswar developments.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-navy-700 shrink-0 group"
          >
            <span>Open full gallery</span>
            <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3-Column Floating Masonry */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cols.map((colItems, colIdx) => (
            <div
              key={colIdx}
              data-gallery-col
              className={`space-y-6 ${colIdx === 1 ? "md:pt-8" : colIdx === 2 ? "md:pt-4" : ""}`}
            >
              {colItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => openItem(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openItem(item.id);
                    }
                  }}
                  className="group relative rounded-card overflow-hidden bg-navy shadow-soft hover:shadow-lift border border-line cursor-pointer transition-shadow duration-300"
                >
                  <div data-clip-lift className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={`${item.title} – ${item.project}`}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>

                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <div className="text-[10px] uppercase tracking-[0.14em] text-gold font-semibold">
                      {item.project}
                    </div>
                    <h3 className="font-display text-base font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          ))}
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
