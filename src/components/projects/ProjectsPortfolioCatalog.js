import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Map as MapIcon,
  Maximize2,
  Route,
  Ruler,
} from "lucide-react";
import { PROJECTS, RESIDENTIAL_SHOWCASE_PHOTOS } from "@/data/companyData";
import LightboxModal from "@/components/ui/LightboxModal";

const CATEGORY_OPTIONS = [
  {
    id: "residential",
    label: "Residential",
    eyebrow: "01 · Residential Project",
    summary: "Skywork Gravity — Gohira Chak, Bhubaneswar • 16 Exclusive G+1 Duplex Villas",
    badge: "Skywork Gravity • 6 Photos",
    thumb: "/images/optimized/sky-greens.webp",
  },
  {
    id: "plotting",
    label: "Plotting",
    eyebrow: "02 · Plotting Project",
    summary: "Skywork Nilakantha — Nilakantheswar, Near Infocity-2 • 18 Demarcated Plots",
    badge: "Nilakantheswar • 18 Plots",
    thumb: "/images/optimized/skywork-nilakantha.webp",
  },
];

/**
 * Shared 2-project Portfolio Catalog in Dropdown Design Style:
 * 1) Residential: Skywork Gravity (with all 6 ZIP architectural photos + direct project details).
 * 2) Plotting: Skywork Nilakantha in Nilakantheswar, Near Infocity-2.
 */
export default function ProjectsPortfolioCatalog({
  onOpenEnquiry,
  showHeader = true,
  initialDivision = "residential",
}) {
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState(
    initialDivision === "plotting" ? "plotting" : "residential"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const menuRef = useRef(null);

  const residentialProject =
    PROJECTS.find((p) => p.division === "Residential") || PROJECTS[0];
  const plottingProject =
    PROJECTS.find((p) => p.division === "Plotting") || PROJECTS[1];

  useEffect(() => {
    const queryCat =
      typeof router.query?.category === "string"
        ? router.query.category.toLowerCase()
        : "";
    if (queryCat === "plotting" || queryCat === "residential") {
      setOpenDropdown(queryCat);
    } else if (typeof window !== "undefined" && window.location.hash === "#plotting") {
      setOpenDropdown("plotting");
    }
  }, [router.query?.category, router.asPath]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  const handleToggleDivision = (id) => {
    setOpenDropdown((prev) => (prev === id ? null : id));
  };

  const handleSelectFromMenu = (id) => {
    setOpenDropdown(id);
    setMenuOpen(false);
    if (typeof window !== "undefined") {
      const target = document.getElementById(`project-dropdown-${id}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  };

  const openPhotoLightbox = (items, index) => {
    setLightboxImages(items);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const activeCategoryMeta =
    CATEGORY_OPTIONS.find((c) => c.id === openDropdown) || CATEGORY_OPTIONS[0];

  return (
    <div className="space-y-8">
      {/* Header Row + 2-Option Category Dropdown Selector */}
      <div
        data-lift-up
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        {showHeader ? (
          <div className="space-y-3 max-w-xl">
            <div className="eyebrow text-navy-700 flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>Portfolio</span>
            </div>
            <h2 className="font-display font-semibold text-navy">
              Our 2 Signature Projects
            </h2>
            <p className="text-sm sm:text-base text-muted">
              Explore our Residential duplex community (Skywork Gravity) and our Plotting project in Nilakantheswar (Skywork Nilakantha).
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            <span className="eyebrow text-navy-700 block">Choose Category</span>
            <p className="text-sm text-muted">
              Select Residential (Skywork Gravity) or Plotting (Skywork Nilakantha — Nilakantheswar).
            </p>
          </div>
        )}

        {/* Styled 2-Item Dropdown Selector */}
        <div ref={menuRef} className="relative w-full sm:w-auto self-start lg:self-auto z-20">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={menuOpen}
            className="w-full sm:w-auto sm:min-w-[240px] bg-white border border-line hover:border-navy rounded-card px-4 py-3 shadow-soft flex items-center justify-between gap-4 text-left transition-colors"
          >
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                Project Category
              </span>
              <span className="font-display text-base font-bold text-navy">
                {activeCategoryMeta.label}
              </span>
            </div>
            <span
              className={`w-8 h-8 rounded-full bg-sand border border-line flex items-center justify-center text-navy transition-transform duration-300 ${
                menuOpen ? "rotate-180 bg-navy text-white border-navy" : ""
              }`}
            >
              <ChevronDown className="w-4 h-4" />
            </span>
          </button>

          {menuOpen && (
            <div
              role="listbox"
              aria-label="Project categories"
              className="absolute left-0 lg:left-auto lg:right-0 mt-2 w-full sm:w-72 bg-white rounded-card border border-line shadow-lift overflow-hidden p-1.5 space-y-1"
            >
              {CATEGORY_OPTIONS.map((opt) => {
                const selected = openDropdown === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => handleSelectFromMenu(opt.id)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-card text-left transition-colors ${
                      selected
                        ? "bg-navy text-white"
                        : "hover:bg-sand text-ink"
                    }`}
                  >
                    <img
                      src={opt.thumb}
                      alt={opt.label}
                      width={44}
                      height={36}
                      className="w-11 h-9 rounded object-cover shrink-0 border border-white/20"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-display text-sm font-bold leading-tight">
                        {opt.label}
                      </div>
                      <div
                        className={`text-[11px] truncate mt-0.5 ${
                          selected ? "text-gold" : "text-muted"
                        }`}
                      >
                        {opt.badge}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ONLY 2 Dropdown Panels: 01. Residential (Skywork Gravity) & 02. Plotting (Skywork Nilakantha) */}
      <div className="space-y-5">
        {/* DROPDOWN 1: RESIDENTIAL — SKYWORK GRAVITY */}
        <div
          id="project-dropdown-residential"
          data-lift-up
          className={`bg-white rounded-[12px] border transition-all duration-300 overflow-hidden shadow-soft ${
            openDropdown === "residential" ? "border-gold/70 shadow-lift" : "border-line"
          }`}
        >
          <button
            type="button"
            onClick={() => handleToggleDivision("residential")}
            aria-expanded={openDropdown === "residential"}
            className="w-full p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left hover:bg-sand/40 transition-colors"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-16 h-12 sm:w-20 sm:h-14 rounded-card overflow-hidden bg-navy border border-line shrink-0">
                <img
                  src="/images/optimized/sky-greens.webp"
                  alt="Skywork Gravity Residential Project"
                  width={80}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>01 · Residential Project</span>
                </div>
                <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-navy leading-tight">
                  Skywork Gravity
                </h3>
                <p className="text-xs sm:text-sm text-muted line-clamp-1">
                  Gohira Chak, Bhubaneswar • 16 Exclusive G+1 Duplex Villas with Clubhouse &amp; 30-Ft Avenue.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-line">
              <span className="text-xs font-semibold text-navy bg-sand px-3.5 py-1.5 rounded-pill border border-line">
                Residential • 6 Photos
              </span>
              <span
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  openDropdown === "residential"
                    ? "bg-navy text-gold border-navy rotate-180"
                    : "bg-sand text-navy border-line"
                }`}
              >
                <ChevronDown className="w-5 h-5" />
              </span>
            </div>
          </button>

          {openDropdown === "residential" && residentialProject && (
            <div className="px-5 sm:px-8 pb-7 pt-5 border-t border-line bg-sand/30 space-y-7">
              {/* ZIP Residential Picture Showcase (6 Photos in Uniform 16:10 Grid) */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="font-display text-lg sm:text-xl font-semibold text-navy">
                      Skywork Gravity — Project Gallery
                    </h4>
                    <p className="text-xs text-muted">
                      Elevated views of the duplex villas, illuminated clubhouse, entry gate, avenue streetscape, and kids play park.
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-navy-700 bg-white px-3 py-1 rounded-pill border border-line self-start sm:self-auto">
                    Click any photo to zoom
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {RESIDENTIAL_SHOWCASE_PHOTOS.map((photo, idx) => (
                    <div
                      key={photo.id}
                      onClick={() => openPhotoLightbox(RESIDENTIAL_SHOWCASE_PHOTOS, idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openPhotoLightbox(RESIDENTIAL_SHOWCASE_PHOTOS, idx);
                        }
                      }}
                      className="group relative aspect-[16/10] w-full rounded-card overflow-hidden bg-navy border border-line shadow-soft hover:shadow-lift cursor-pointer"
                    >
                      <img
                        src={photo.image}
                        alt={photo.title}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                      <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
                          {photo.project}
                        </span>
                        <h5 className="font-display text-sm sm:text-base font-semibold leading-snug">
                          {photo.title}
                        </h5>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skywork Gravity Summary & Direct Action Bar */}
              <div className="bg-white rounded-card p-6 border border-line shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-pill bg-navy text-white text-[10px] font-bold uppercase tracking-wider">
                      {residentialProject.status}
                    </span>
                    <span className="text-xs font-semibold text-navy-700">
                      {residentialProject.bhkRange} • {residentialProject.builtUpArea}
                    </span>
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-navy">
                    {residentialProject.name} — {residentialProject.locality}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {residentialProject.overview}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                  {onOpenEnquiry ? (
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(residentialProject.name)}
                      className="btn-gold-shine py-3 px-6 rounded-pill text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-soft"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Site Visit</span>
                    </button>
                  ) : (
                    <Link
                      href="/contact"
                      className="btn-gold-shine py-3 px-6 rounded-pill text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-soft"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Enquire Now</span>
                    </Link>
                  )}

                  <Link
                    href={`/projects/${residentialProject.slug}`}
                    className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-pill border border-navy text-navy hover:bg-navy hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>View Full Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* DROPDOWN 2: PLOTTING — SKYWORK NILAKANTHA (NILAKANTHESWAR) */}
        <div
          id="project-dropdown-plotting"
          data-lift-up
          className={`bg-white rounded-[12px] border transition-all duration-300 overflow-hidden shadow-soft ${
            openDropdown === "plotting" ? "border-gold/70 shadow-lift" : "border-line"
          }`}
        >
          <button
            type="button"
            onClick={() => handleToggleDivision("plotting")}
            aria-expanded={openDropdown === "plotting"}
            className="w-full p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left hover:bg-sand/40 transition-colors"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-16 h-12 sm:w-20 sm:h-14 rounded-card overflow-hidden bg-navy border border-line shrink-0">
                <img
                  src="/images/optimized/skywork-nilakantha.webp"
                  alt="Skywork Nilakantha Nilakantheswar Plotting Layout"
                  width={80}
                  height={56}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold flex items-center gap-1.5">
                  <MapIcon className="w-3.5 h-3.5" />
                  <span>02 · Plotting Project</span>
                </div>
                <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-navy leading-tight">
                  Skywork Nilakantha
                </h3>
                <p className="text-xs sm:text-sm text-muted line-clamp-1">
                  Nilakantheswar, Near Infocity-2 • 18 Demarcated Residential Plots (Block A &amp; Block B).
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-line">
              <span className="text-xs font-semibold text-navy bg-sand px-3.5 py-1.5 rounded-pill border border-line">
                Nilakantheswar • 18 Plots
              </span>
              <span
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  openDropdown === "plotting"
                    ? "bg-navy text-gold border-navy rotate-180"
                    : "bg-sand text-navy border-line"
                }`}
              >
                <ChevronDown className="w-5 h-5" />
              </span>
            </div>
          </button>

          {openDropdown === "plotting" && plottingProject && (
            <div className="px-5 sm:px-8 pb-7 pt-6 border-t border-line bg-sand/30">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                {/* Left 5 Columns: Full Uncropped Plotting Master Layout */}
                <div className="lg:col-span-5">
                  <div
                    onClick={() =>
                      openPhotoLightbox(
                        [
                          {
                            image: plottingProject.featuredImage,
                            title: `${plottingProject.name} – Master Plot Layout`,
                            project: plottingProject.locality,
                            desc: plottingProject.configuration,
                          },
                        ],
                        0
                      )
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openPhotoLightbox(
                          [
                            {
                              image: plottingProject.featuredImage,
                              title: `${plottingProject.name} – Master Plot Layout`,
                              project: plottingProject.locality,
                              desc: plottingProject.configuration,
                            },
                          ],
                          0
                        );
                      }
                    }}
                    className="group relative aspect-[3/4] max-w-md mx-auto w-full rounded-card overflow-hidden bg-navy border border-line shadow-soft hover:shadow-lift cursor-pointer"
                  >
                    <img
                      src={plottingProject.featuredImage}
                      alt="Skywork Nilakantha Nilakantheswar Near Infocity-2 Plotting Master Layout"
                      width={plottingProject.imageWidth}
                      height={plottingProject.imageHeight}
                      loading="lazy"
                      className="w-full h-full object-contain bg-[#182717] transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-navy/85 backdrop-blur-md border border-white/20 text-white text-xs font-semibold shadow-soft">
                      <Maximize2 className="w-3.5 h-3.5 text-gold" />
                      <span>Zoom Plan</span>
                    </span>
                  </div>
                </div>

                {/* Right 7 Columns: Skywork Nilakantha Specs & Plot Matrix */}
                <div className="lg:col-span-7 bg-white rounded-card p-6 sm:p-8 border border-line shadow-soft flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                          Demarcated Residential Plotting
                        </div>
                        <h4 className="font-display text-2xl sm:text-3xl font-semibold text-navy mt-1">
                          {plottingProject.name}
                        </h4>
                        <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted mt-1">
                          <MapPin className="w-4 h-4 text-gold shrink-0" />
                          <span>{plottingProject.location}</span>
                        </div>
                      </div>

                      <span className="px-3.5 py-1.5 rounded-pill bg-navy text-white text-xs font-bold uppercase tracking-wider">
                        {plottingProject.statusBadge}
                      </span>
                    </div>

                    <p className="text-sm text-ink leading-relaxed">
                      {plottingProject.overview}
                    </p>

                    {/* Structured Key Specs Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="p-3.5 rounded-card bg-sand border border-line space-y-1">
                        <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-navy-700">
                          <Ruler className="w-3.5 h-3.5 text-gold" />
                          Plot Dimensions
                        </span>
                        <p className="text-xs font-semibold text-navy">
                          40&apos; × 52&apos; (2,080 sq. ft.) &amp; 30&apos; × 52&apos; (1,560 sq. ft.)
                        </p>
                      </div>

                      <div className="p-3.5 rounded-card bg-sand border border-line space-y-1">
                        <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-navy-700">
                          <Building2 className="w-3.5 h-3.5 text-gold" />
                          Plot Blocks
                        </span>
                        <p className="text-xs font-semibold text-navy">
                          Block A (100–108) &amp; Block B (200–208) • 18 Plots
                        </p>
                      </div>

                      <div className="p-3.5 rounded-card bg-sand border border-line space-y-1">
                        <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-navy-700">
                          <Route className="w-3.5 h-3.5 text-gold" />
                          Road Width
                        </span>
                        <p className="text-xs font-semibold text-navy">
                          30&apos; Wide Govt. Road &amp; 30&apos; Internal Road
                        </p>
                      </div>

                      <div className="p-3.5 rounded-card bg-sand border border-line space-y-1">
                        <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-navy-700">
                          <MapPin className="w-3.5 h-3.5 text-gold" />
                          Location &amp; ORERA
                        </span>
                        <p className="text-xs font-semibold text-navy">
                          Nilakantheswar • {plottingProject.reraNumber}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {plottingProject.highlights.slice(0, 4).map((hl) => (
                        <div key={hl} className="flex items-start gap-2 text-xs text-ink">
                          <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-line flex flex-col sm:flex-row gap-3">
                    {onOpenEnquiry ? (
                      <button
                        type="button"
                        onClick={() => onOpenEnquiry(plottingProject.name)}
                        className="btn-gold-shine flex-1 py-3.5 px-6 rounded-pill text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-soft"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>Book Plotting Site Visit</span>
                      </button>
                    ) : (
                      <Link
                        href="/contact"
                        className="btn-gold-shine flex-1 py-3.5 px-6 rounded-pill text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-soft"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>Enquire for Plots</span>
                      </Link>
                    )}

                    <Link
                      href={`/projects/${plottingProject.slug}`}
                      className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-pill border border-navy text-navy hover:bg-navy hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <span>View Plot Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <LightboxModal
        isOpen={lightboxOpen}
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
}
