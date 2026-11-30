import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Compass, Maximize2, MapPin, Layers, ArrowRight } from "lucide-react";
import LightboxModal from "../ui/LightboxModal";

export default function BlueprintsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const blueprints = [
    {
      id: "master-plan",
      title: "Master Community Layout & Circulation Plan",
      subtitle: "Gohira Chak, Janla (400m from NH-16)",
      image: "/images/projects/skywork-gravity-master-plan.png",
      tag: "Master Plan",
      specs: [
        "16 Exclusive Duplex Villas",
        "Two Parallel Rows: Block A & B",
        "30-Foot Wide Internal Arterial Road",
        "Entrance Gate with 24/7 Security Cabin & Clubhouse"
      ],
      description: "Carefully calibrated layout ensuring equal spatial privacy, smooth vehicular circulation, and direct pedestrian connectivity to community amenities."
    },
    {
      id: "block-a",
      title: "Block A Architectural Floor Plan (Units 100–107)",
      subtitle: "South-Facing Duplex Villa (1,350 sq. ft.)",
      image: "/images/projects/skywork-gravity-block-a-plan.png",
      tag: "Floor Plan A",
      specs: [
        "Orientation: South-Facing",
        "Ground Floor: Living/Dining, Kitchen, 2 Bedrooms, Double Car Porch",
        "First Floor: Mirror Bedroom Suite + 12×16 ft Private Balcony",
        "Natural Sunlight & Cross-Ventilation"
      ],
      description: "Designed for South-facing orientation providing abundant day illumination and energy-efficient cooling breezes throughout both living levels."
    },
    {
      id: "block-b",
      title: "Block B Architectural Floor Plan (Units 200–207)",
      subtitle: "North-Facing Duplex Villa (1,350 sq. ft.)",
      image: "/images/projects/skywork-gravity-block-b-plan.png",
      tag: "Floor Plan B",
      specs: [
        "Orientation: North-Facing",
        "Seamless Mirrored Spatial Luxury",
        "Central Core Staircase Connecting Levels",
        "Private Double Vehicle Parking Portico"
      ],
      description: "North-facing mirrored architecture maintaining identical structural standards and functional ease across all 8 duplex units."
    },
    {
      id: "location-map",
      title: "Janla & NH-16 Corridor Regional Blueprint",
      subtitle: "Strategic Real Estate Hub of Greater Bhubaneswar",
      image: "/images/projects/skywork-gravity-location-map.png",
      tag: "Location Blueprint",
      specs: [
        "400m from NH-16 National Highway",
        "DN Regalia Mall – 3.5 KM (6 mins)",
        "Infocity-2 / Info Valley – 3.5 KM (6 mins)",
        "Khordha / Jatani Railway Station – 5.2 KM (9 mins)"
      ],
      description: "Positioned directly in the fastest-appreciating residential corridor between Bhubaneswar smart city and the educational/IT clusters."
    }
  ];

  const currentBlueprint = blueprints[activeTab];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-400 uppercase tracking-widest px-3 py-1 rounded-md bg-white/5 border border-white/10">
              <Compass className="w-3.5 h-3.5 text-brand-400" />
              <span>ARCHITECTURAL DRAWINGS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
              Master Layouts & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-400 to-white">
                Floor Plan Blueprints.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Examine the actual community layouts, orientation blueprints, and floor designs of our residential enclaves.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex flex-wrap gap-2 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/80">
            {blueprints.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(idx)}
                className={`text-xs font-bold px-3.5 py-2 rounded-lg transition-all duration-200 ${
                  activeTab === idx
                    ? "bg-brand-600 text-white shadow-md font-extrabold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.tag}
              </button>
            ))}
          </div>
        </div>

        {/* Blueprint Viewer Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-800/60 rounded-3xl p-6 sm:p-10 border border-slate-700/60 backdrop-blur-md">
          {/* Blueprint Image View */}
          <div
            className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[480px] rounded-2xl overflow-hidden bg-white/5 border border-slate-700 cursor-pointer group"
            onClick={() => setLightboxOpen(true)}
          >
            <Image
              src={currentBlueprint.image}
              alt={currentBlueprint.title}
              fill
              className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
            />
            {/* Click to expand overlay */}
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="bg-brand-600 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 shadow-lg">
                <Maximize2 className="w-4 h-4" />
                <span>View Full-Resolution Blueprint</span>
              </div>
            </div>
            <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-[11px] text-brand-300 font-semibold border border-white/10">
              {currentBlueprint.tag} • Click to Zoom
            </div>
          </div>

          {/* Blueprint Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">
                {currentBlueprint.subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {currentBlueprint.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed pt-1">
                {currentBlueprint.description}
              </p>
            </div>

            {/* Architectural Specifications Checklist */}
            <div className="space-y-2.5 pt-2 border-t border-slate-700/60">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Key Architectural Details
              </h4>
              <div className="space-y-2">
                {currentBlueprint.specs.map((spec, i) => (
                  <div key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-2 shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center justify-center space-x-2 bg-brand-600 hover:bg-brand-500 text-white font-bold px-6 py-3 rounded-xl text-xs shadow-md transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Inspect Detailed Blueprint</span>
              </button>

              <Link
                href="/projects/skywork-gravity"
                className="inline-flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-xl text-xs border border-white/10 transition-colors"
              >
                <span>Full Project Page</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox for Full-Resolution Blueprint Inspection */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={blueprints.map((b) => ({
          image: b.image,
          title: b.title,
          desc: b.description,
          category: b.tag
        }))}
        currentIndex={activeTab}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setActiveTab}
      />
    </section>
  );
}
