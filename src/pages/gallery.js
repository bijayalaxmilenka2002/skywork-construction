import { useState } from "react";
import Layout from "@/components/layout/Layout";
import PageHeroBanner from "@/components/ui/PageHeroBanner";
import SectionContainer from "@/components/ui/SectionContainer";
import LightboxModal from "@/components/ui/LightboxModal";
import EnquirySection from "@/components/home/EnquirySection";
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from "@/data/gallery";
import { PAGE_BREADCRUMBS } from "@/data/navigation";
import { Maximize2 } from "lucide-react";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <Layout
      title="Architectural Gallery – Bhubaneswar Projects"
      description="Browse exterior elevations, community landscapes, construction progress, and master plans from Sky Work Construction in Bhubaneswar."
      breadcrumbs={PAGE_BREADCRUMBS.gallery}
      transparentHeader
    >
      {() => (
        <>
          <PageHeroBanner
            currentLabel="Gallery"
            eyebrow="Visual Archive"
            title="Architectural Gallery"
            description="Site photos, duplex exteriors, construction progress, and plotted layouts across Skywork Gravity and Skywork Nilakantha."
          />

          <SectionContainer bg="sand" className="min-h-[65vh]">
              <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-line">
                {GALLERY_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-2 rounded-pill text-xs font-semibold transition-all duration-300 ${
                      activeCategory === cat
                        ? "bg-navy text-white shadow-soft"
                        : "bg-white text-ink border border-line hover:border-navy"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
                {filteredItems.map((item, idx) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setActiveImageIndex(idx);
                      setLightboxOpen(true);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveImageIndex(idx);
                        setLightboxOpen(true);
                      }
                    }}
                    className="group relative aspect-[16/10] rounded-card overflow-hidden cursor-pointer bg-navy shadow-soft hover:shadow-lift border border-line"
                  >
                    <img
                      src={item.image}
                      alt={`${item.title} – ${item.project}`}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-200"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200" />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-navy/90 border border-white/20 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
                        {item.project}
                      </div>
                      <h2 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h2>
                    </div>
                  </div>
                ))}
              </div>
          </SectionContainer>

          <LightboxModal
            isOpen={lightboxOpen}
            images={filteredItems}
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
