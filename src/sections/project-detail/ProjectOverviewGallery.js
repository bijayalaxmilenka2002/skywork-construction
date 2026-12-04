import { CheckCircle2, Maximize2 } from "lucide-react";

export default function ProjectOverviewGallery({
  project,
  galleryImages,
  onSelectImage,
}) {
  return (
    <>
      <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-4">
        <h2 className="font-display text-2xl font-semibold text-navy">Project Overview</h2>
        <p className="text-sm sm:text-base text-ink leading-relaxed">{project.overview}</p>

        <div className="pt-4 border-t border-line">
          <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-muted mb-3">
            Key Highlights
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.highlights.map((h, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm text-ink">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-1" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-5">
        <h2 className="font-display text-2xl font-semibold text-navy">
          Gallery &amp; Elevations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {galleryImages.map((item, idx) => (
            <div
              key={idx}
              onClick={() => onSelectImage(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectImage(idx);
                }
              }}
              className={`group relative rounded-card overflow-hidden cursor-pointer bg-navy border border-line ${
                project.division === "Plotting" ? "aspect-[3/4]" : "aspect-[16/10]"
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ${
                  project.division === "Plotting"
                    ? "object-contain bg-[#182717]"
                    : "object-cover"
                }`}
              />
              <span className="absolute bottom-2.5 right-2.5 p-2 rounded-full bg-navy/80 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
