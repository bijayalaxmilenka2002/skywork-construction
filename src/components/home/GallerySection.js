import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Maximize2, ArrowRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/companyData";
import LightboxModal from "../ui/LightboxModal";

export default function GallerySection() {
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
    <section className="py-24 bg-white" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-600 uppercase tracking-widest px-3 py-1 rounded-md bg-brand-50 border border-brand-100">
              <span>VISUAL SHOWCASE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Architectural <span className="text-brand-600">Gallery.</span>
            </h2>
            <p className="text-base text-slate-600">
              Explore all actual project elevations, community layouts, floor plans, and construction photographs from our Bhubaneswar developments.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-100/80 p-1.5 rounded-xl border border-slate-200/80">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-bold px-3.5 py-1.5 rounded-lg transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-white text-slate-900 shadow-sm font-extrabold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid - Displaying ALL filtered items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(idx)}
              className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden cursor-pointer bg-slate-900 shadow-md hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-300 border border-slate-200/60 hover:-translate-y-1"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Tag pill */}
              <div className="absolute top-4 left-4">
                <span className="text-[11px] font-bold text-white bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                  {item.category}
                </span>
              </div>

              {/* Expand Icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <div className="text-xs font-bold text-brand-300 uppercase tracking-wider">
                  {item.project}
                </div>
                <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-brand-200 transition-colors line-clamp-1">
                  {item.title}
                </h4>
                {item.desc && (
                  <p className="text-xs text-slate-300 line-clamp-2">
                    {item.desc}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Information Bar */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-sm font-bold text-slate-900">
              Interactive Full-Screen View Available
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any image card above to launch high-resolution architectural inspection with next/previous controls.
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center space-x-2 bg-slate-900 hover:bg-brand-600 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition-colors duration-300 shadow-sm shrink-0"
          >
            <span>Open Dedicated Gallery Page</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={filteredItems}
        currentIndex={activeImageIndex}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setActiveImageIndex}
      />
    </section>
  );
}
