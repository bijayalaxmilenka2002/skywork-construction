import { ArrowRight, Building2, Calendar, ChevronDown, Maximize2 } from "lucide-react";
import { RESIDENTIAL_INTERIOR_PHOTOS, RESIDENTIAL_SHOWCASE_PHOTOS } from "@/data/gallery";
import ActionButton from "@/components/ui/ActionButton";

function PhotoTile({ photo, index, allPhotos, onOpenLightbox, tagText }) {
  return (
    <div
      key={photo.id}
      onClick={() => onOpenLightbox(allPhotos, index)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenLightbox(allPhotos, index);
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
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-200" />
      <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-navy/90 border border-white/20 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
        <Maximize2 className="w-3.5 h-3.5" />
      </span>
      <div className="absolute bottom-3 left-4 right-4 text-white">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
          {tagText}
        </span>
        <h5 className="font-display text-sm sm:text-base font-semibold leading-snug">
          {photo.title}
        </h5>
      </div>
    </div>
  );
}

export default function ResidentialDivisionPanel({
  isOpen,
  project,
  onToggle,
  onOpenLightbox,
  onOpenEnquiry,
}) {
  const allResidentialPhotos = [...RESIDENTIAL_SHOWCASE_PHOTOS, ...RESIDENTIAL_INTERIOR_PHOTOS];
  const exteriorCount = RESIDENTIAL_SHOWCASE_PHOTOS.length;
  return (
    <div
      id="project-dropdown-residential"
      data-lift-up
      className={`bg-white rounded-[12px] border transition-all duration-300 overflow-hidden shadow-soft ${
        isOpen ? "border-gold/70 shadow-lift" : "border-line"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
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
              Gohira Chak, Bhubaneswar • 16 G+1 Duplex Villas with Clubhouse &amp; 30-Ft Road.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-line">
          <span className="text-xs font-semibold text-navy bg-sand px-3.5 py-1.5 rounded-pill border border-line">
            Residential • {allResidentialPhotos.length} Photos
          </span>
          <span
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
              isOpen ? "bg-navy text-gold border-navy rotate-180" : "bg-sand text-navy border-line"
            }`}
          >
            <ChevronDown className="w-5 h-5" />
          </span>
        </div>
      </button>

      {isOpen && project && (
        <div className="px-5 sm:px-8 pb-7 pt-5 border-t border-line bg-sand/30 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-display text-lg sm:text-xl font-semibold text-navy">
                  Skywork Gravity — Exteriors &amp; Community Views
                </h4>
                <p className="text-xs text-muted">
                  Duplex villas, clubhouse facade, entry gate, 30-foot street, and landscaped play park.
                </p>
              </div>
              <span className="text-[11px] font-semibold text-navy-700 bg-white px-3 py-1 rounded-pill border border-line self-start sm:self-auto">
                Click any photo to zoom
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {RESIDENTIAL_SHOWCASE_PHOTOS.map((photo, idx) => (
                <PhotoTile
                  key={photo.id}
                  photo={photo}
                  index={idx}
                  allPhotos={allResidentialPhotos}
                  onOpenLightbox={onOpenLightbox}
                  tagText={photo.project}
                />
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-2 border-t border-line/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
              <div>
                <h4 className="font-display text-lg sm:text-xl font-semibold text-navy">
                  Duplex Villa Interiors &amp; Living Spaces
                </h4>
                <p className="text-xs text-muted">
                  Open living &amp; dining hall, L-shaped modular kitchen, master suite with lit wardrobe, and marble-clad bathrooms.
                </p>
              </div>
              <span className="text-[11px] font-semibold text-navy bg-white px-3 py-1 rounded-pill border border-line self-start sm:self-auto">
                {RESIDENTIAL_INTERIOR_PHOTOS.length} Interior Views
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {RESIDENTIAL_INTERIOR_PHOTOS.map((photo, idx) => (
                <PhotoTile
                  key={photo.id}
                  photo={photo}
                  index={exteriorCount + idx}
                  allPhotos={allResidentialPhotos}
                  onOpenLightbox={onOpenLightbox}
                  tagText={photo.category}
                />
              ))}
            </div>
          </div>

          <div className="bg-white rounded-card p-6 border border-line shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-pill bg-navy text-white text-[10px] font-bold uppercase tracking-wider">
                  {project.status}
                </span>
                <span className="text-xs font-semibold text-navy-700">
                  {project.bhkRange} • {project.builtUpArea}
                </span>
              </div>
              <h4 className="font-display text-2xl font-semibold text-navy">
                {project.name} — {project.locality}
              </h4>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">{project.overview}</p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              {onOpenEnquiry ? (
                <ActionButton onClick={() => onOpenEnquiry(project.name)}>
                  <Calendar className="w-4 h-4" />
                  <span>Book Site Visit</span>
                </ActionButton>
              ) : (
                <ActionButton href="/contact">
                  <Calendar className="w-4 h-4" />
                  <span>Enquire Now</span>
                </ActionButton>
              )}

              <ActionButton variant="outline" href={`/projects/${project.slug}`}>
                <span>View Full Details</span>
                <ArrowRight className="w-4 h-4" />
              </ActionButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
