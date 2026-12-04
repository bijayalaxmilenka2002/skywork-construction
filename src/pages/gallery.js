import { useState } from "react";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import LightboxModal from "@/components/ui/LightboxModal";
import EnquirySection from "@/components/home/EnquirySection";
import { GALLERY_ITEMS } from "@/data/companyData";
import { Maximize2, ChevronRight } from "lucide-react";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const categories = ["All", "Exterior", "Community", "Progress", "Blueprints"];

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Gallery", href: "/gallery" },
  ];

  return (
    <Layout
      title="Architectural Gallery – Bhubaneswar Projects"
      description="Browse exterior elevations, community landscapes, construction progress, and master plans from Sky Work Construction in Bhubaneswar."
      breadcrumbs={breadcrumbs}
      transparentHeader
    >
      {() => (
        <>
          <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-navy text-white">
            <div className="container-arch space-y-5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/70">
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-gold font-semibold">Gallery</span>
              </nav>

              <div className="max-w-3xl space-y-3">
                <div className="eyebrow text-gold flex items-center gap-3">
                  <span className="w-7 h-[1.5px] bg-gold" />
                  <span>Visual Archive</span>
                </div>
                <h1 className="font-display font-semibold text-white">
                  Architectural Gallery
                </h1>
                <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
                  Site photos, duplex exteriors, construction progress, and plotted layouts across Skywork Gravity and Skywork Nilakantha.
                </p>
              </div>
            </div>
          </section>

          <section className="section-pad bg-sand min-h-[65vh]">
            <div className="container-arch">
              <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-line">
                {categories.map((cat) => (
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
            </div>
          </section>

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
