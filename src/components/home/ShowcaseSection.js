import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Maximize2, ArrowRight, MapPin, Eye } from "lucide-react";
import LightboxModal from "../ui/LightboxModal";

export default function ShowcaseSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const showcaseImages = [
    {
      id: 1,
      title: "Luxury Duplex Facade at Dusk",
      subtitle: "Warm Evening Illumination",
      location: "Janla Corridor, Bhubaneswar",
      project: "Sky Villas",
      image: "/images/showcase/skywork-showcase-1.jpg",
      tag: "Dusk Architecture",
      desc: "Architectural evening exterior illumination showcasing warm accent lights, modern geometric pergolas, and double car porch."
    },
    {
      id: 2,
      title: "Modern Contemporary Duplex Elevation",
      subtitle: "G+1 Luxury Living",
      location: "Gohira Chak, Bhubaneswar",
      project: "Skywork Gravity",
      image: "/images/showcase/skywork-showcase-2.jpg",
      tag: "Villa Elevation",
      desc: "G+1 luxury duplex villa with natural wood finish paneling, glass railings, and expansive floor-to-ceiling windows."
    },
    {
      id: 3,
      title: "Gated Villa Avenue & Landscaped Entrance",
      subtitle: "Lush Greenery & Paved Driveways",
      location: "Chandaka Road",
      project: "Sky Greens",
      image: "/images/showcase/skywork-showcase-3.jpg",
      tag: "Landscape Architecture",
      desc: "Lush green landscaped front lawn and stone-paved driveway leading to private residential duplex retreat."
    },
    {
      id: 4,
      title: "Cloud Elite Daylight Architectural Elevation",
      subtitle: "Flagship 4 BHK Duplex Residences",
      location: "50m from NH-16, Janla",
      project: "Cloud Elite",
      image: "/images/showcase/skywork-showcase-4.jpg",
      tag: "Flagship Project",
      desc: "Vibrant daylight perspective of 4 BHK luxury duplex with rooftop garden living, just 50m from NH-16."
    },
    {
      id: 5,
      title: "Contemporary Villa Side Elevation & Balconies",
      subtitle: "Geometric Lines & Sun Louvers",
      location: "Patia Extension",
      project: "Sky Villas",
      image: "/images/showcase/skywork-showcase-5.jpg",
      tag: "Bespoke Design",
      desc: "Sleek architectural lines with stone textures, designer louvers, and private master bedroom sit-out balcony."
    },
    {
      id: 6,
      title: "Sky Habitat Modern Residential Horizon",
      subtitle: "Sustainable Urban Living",
      location: "Near SUM Hospital",
      project: "Sky Habitat",
      image: "/images/showcase/skywork-showcase-6.jpg",
      tag: "Modern Housing",
      desc: "Harmonious blend of sustainable architectural engineering, manicured shrubs, and Vastu-compliant layout."
    }
  ];

  const handleOpen = (idx) => {
    setActiveImageIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-600 uppercase tracking-widest px-3 py-1 rounded-md bg-brand-50 border border-brand-100">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ARCHITECTURAL PHOTOGRAPHY & RENDERS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Curated Residential <br />
              <span className="text-brand-600">Architectural Showcase.</span>
            </h2>
            <p className="text-base text-slate-600">
              High-definition renders and elevations highlighting the architectural elegance, generous natural illumination, and premium exterior finishes of Sky Work residences.
            </p>
          </div>

          <div className="text-xs font-semibold text-slate-500 bg-slate-100 px-4 py-2 rounded-xl border border-slate-200">
            6 High-Resolution Renders • Click Any Image to Zoom
          </div>
        </div>

        {/* 6-Card High-Impact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {showcaseImages.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => handleOpen(idx)}
              className="group bg-slate-900 rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-brand-500/15 transition-all duration-500 border border-slate-200/80 flex flex-col hover:-translate-y-1.5"
            >
              {/* Image with zoom */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-950">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Tag pill */}
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-bold text-white bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    {item.tag}
                  </span>
                </div>

                {/* Zoom button */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Bottom title inside image */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xs font-bold text-brand-300">
                    {item.project}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-brand-200 transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center space-x-1.5 text-[11px] text-slate-300 mt-1">
                    <MapPin className="w-3 h-3 text-brand-400 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Card text */}
              <div className="p-5 bg-white flex-1 flex flex-col justify-between">
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {item.desc}
                </p>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-brand-600 group-hover:text-brand-700">
                  <span>View Full Architectural Resolution</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={showcaseImages.map((s) => ({
          image: s.image,
          title: s.title,
          desc: s.desc,
          category: s.tag,
          project: s.project
        }))}
        currentIndex={activeImageIndex}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setActiveImageIndex}
      />
    </section>
  );
}
