import { useState } from "react";
import Image from "next/image";
import Layout from "@/components/layout/Layout";
import LightboxModal from "@/components/ui/LightboxModal";
import FinalCTASection from "@/components/home/FinalCTASection";
import { GALLERY_ITEMS } from "@/data/companyData";
import { Maximize2, Tag, Filter } from "lucide-react";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const categories = ["All", "Exterior", "Interior", "Project Highlights", "Construction Progress"];

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const handleOpenLightbox = (index) => {
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <Layout
      title="Architectural Gallery"
      description="View high-resolution elevations, master plans, floor layouts, and construction precision of Sky Work Construction projects in Bhubaneswar."
    >
      {({ onOpenEnquiry }) => (
        <>
          {/* Header */}
          <section className="relative py-24 bg-navy-900 text-white overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-300 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <span>PROJECT VISUAL MEDIA</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
                Architectural <span className="text-brand-400">Gallery.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
                Real architectural renders, duplex elevations, master community layouts, and structural progress from our Bhubaneswar sites.
              </p>
            </div>
          </section>

          {/* Gallery Main */}
          <section className="py-20 bg-slate-50 min-h-[70vh]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Filter Tabs */}
              <div className="flex items-center justify-center mb-12">
                <div className="flex flex-wrap items-center justify-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`text-xs font-bold px-4 py-2 rounded-xl transition-all duration-200 ${
                        activeCategory === cat
                          ? "bg-brand-600 text-white shadow-md font-extrabold"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredItems.map((item, idx) => (
                  <div
                    key={item.id}
                    onClick={() => handleOpenLightbox(idx)}
                    className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer bg-slate-900 shadow-md hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-500 border border-slate-200/60"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                    {/* Tag badge */}
                    <div className="absolute top-4 left-4">
                      <span className="text-[11px] font-bold text-white bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                        {item.category}
                      </span>
                    </div>

                    {/* Zoom Icon */}
                    <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <Maximize2 className="w-4 h-4" />
                    </div>

                    {/* Bottom Info */}
                    <div className="absolute bottom-5 left-5 right-5 text-white space-y-1.5">
                      <div className="text-xs font-bold text-brand-300">
                        {item.project}
                      </div>
                      <h3 className="text-base font-bold text-white leading-snug group-hover:text-brand-200 transition-colors">
                        {item.title}
                      </h3>
                      {item.desc && (
                        <p className="text-xs text-slate-300 line-clamp-2">
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Lightbox Modal */}
          <LightboxModal
            isOpen={lightboxOpen}
            images={filteredItems}
            currentIndex={activeImageIndex}
            onClose={() => setLightboxOpen(false)}
            onIndexChange={setActiveImageIndex}
          />

          {/* Final CTA */}
          <FinalCTASection onOpenEnquiry={onOpenEnquiry} />
        </>
      )}
    </Layout>
  );
}
