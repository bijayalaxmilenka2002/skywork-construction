import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Map as MapIcon,
  MapPin,
  Maximize2,
  Route,
  Ruler,
} from "lucide-react";
import ActionButton from "@/components/ui/ActionButton";

export default function PlottingDivisionPanel({
  isOpen,
  project,
  onToggle,
  onOpenLightbox,
  onOpenEnquiry,
}) {
  const triggerPlanLightbox = () => {
    onOpenLightbox(
      [
        {
          image: project.featuredImage,
          title: `${project.name} – Master Plot Layout`,
          project: project.locality,
          desc: project.configuration,
        },
      ],
      0
    );
  };

  const plotSpecTiles = project
    ? [
        { icon: Ruler, label: "Plot Dimensions", value: "40' × 52' (2,080 sq. ft.) & 30' × 52' (1,560 sq. ft.)" },
        { icon: Building2, label: "Plot Blocks", value: "Block A (100–108) & Block B (200–208) • 18 Plots" },
        { icon: Route, label: "Road Width", value: "30' Wide Govt. Road & 30' Internal Road" },
        { icon: MapPin, label: "Location & ORERA", value: `Nilakantheswar • ${project.reraNumber}` },
      ]
    : [];

  return (
    <div
      id="project-dropdown-plotting"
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
              isOpen ? "bg-navy text-gold border-navy rotate-180" : "bg-sand text-navy border-line"
            }`}
          >
            <ChevronDown className="w-5 h-5" />
          </span>
        </div>
      </button>

      {isOpen && project && (
        <div className="px-5 sm:px-8 pb-7 pt-6 border-t border-line bg-sand/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5">
              <div
                onClick={triggerPlanLightbox}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    triggerPlanLightbox();
                  }
                }}
                className="group relative aspect-[3/4] max-w-md mx-auto w-full rounded-card overflow-hidden bg-navy border border-line shadow-soft hover:shadow-lift cursor-pointer"
              >
                <img
                  src={project.featuredImage}
                  alt="Skywork Nilakantha Nilakantheswar Near Infocity-2 Plotting Master Layout"
                  width={project.imageWidth}
                  height={project.imageHeight}
                  loading="lazy"
                  className="w-full h-full object-contain bg-[#182717] transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-navy border border-white/20 text-white text-xs font-semibold shadow-soft">
                  <Maximize2 className="w-3.5 h-3.5 text-gold" />
                  <span>Zoom Plan</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-card p-6 sm:p-8 border border-line shadow-soft flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                      Demarcated Residential Plotting
                    </div>
                    <h4 className="font-display text-2xl sm:text-3xl font-semibold text-navy mt-1">
                      {project.name}
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted mt-1">
                      <MapPin className="w-4 h-4 text-gold shrink-0" />
                      <span>{project.location}</span>
                    </div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-pill bg-navy text-white text-xs font-bold uppercase tracking-wider">
                    {project.statusBadge}
                  </span>
                </div>

                <p className="text-sm text-ink leading-relaxed">{project.overview}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {plotSpecTiles.map(({ icon: SpecIcon, label, value }) => (
                    <div key={label} className="p-3.5 rounded-card bg-sand border border-line space-y-1">
                      <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-navy-700">
                        <SpecIcon className="w-3.5 h-3.5 text-gold" />
                        {label}
                      </span>
                      <p className="text-xs font-semibold text-navy">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {project.highlights.slice(0, 4).map((hl) => (
                    <div key={hl} className="flex items-start gap-2 text-xs text-ink">
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-line flex flex-col sm:flex-row gap-3">
                {onOpenEnquiry ? (
                  <ActionButton
                    onClick={() => onOpenEnquiry(project.name)}
                    className="flex-1 py-3.5 px-6"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Plotting Site Visit</span>
                  </ActionButton>
                ) : (
                  <ActionButton href="/contact" className="flex-1 py-3.5 px-6">
                    <Calendar className="w-4 h-4" />
                    <span>Enquire for Plots</span>
                  </ActionButton>
                )}

                <ActionButton
                  variant="outline"
                  href={`/projects/${project.slug}`}
                  className="py-3.5 px-6"
                >
                  <span>View Plot Details</span>
                  <ArrowRight className="w-4 h-4" />
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
