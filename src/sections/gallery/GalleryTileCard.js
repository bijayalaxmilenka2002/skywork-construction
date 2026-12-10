import { Maximize2 } from "lucide-react";

export default function GalleryTileCard({ item, onSelect }) {
  return (
    <div
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className="group bg-white rounded-card overflow-hidden border border-line shadow-soft hover:shadow-lift hover:border-gold/60 cursor-pointer flex flex-col transition-all duration-200"
    >
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden ${
          item.isPlan ? "" : "bg-navy"
        }`}
        style={item.isPlan ? { backgroundColor: item.planBg || "#F7F5F0" } : undefined}
      >
        <img
          src={item.image}
          alt={`${item.title} – ${item.project}`}
          width={item.width}
          height={item.height}
          loading="lazy"
          className={`w-full h-full transition-transform duration-200 group-hover:scale-[1.03] ${
            item.isPlan ? "object-contain p-2.5" : "object-cover object-center"
          }`}
        />

        <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-navy text-white border border-white/25 flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 shadow-sm">
          <Maximize2 className="w-3.5 h-3.5" />
        </span>

        {!item.isPlan && (
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-navy/55 to-transparent pointer-events-none"
          />
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-1.5 border-t border-line bg-white">
        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
          <span>{item.section}</span>
          <span className="text-muted font-semibold">{item.isPlan ? "Layout Plan" : "Photo"}</span>
        </div>
        <h4 className="font-display text-base font-semibold text-navy leading-snug group-hover:text-accent transition-colors">
          {item.title}
        </h4>
        <p className="text-xs text-muted line-clamp-2 leading-relaxed">{item.desc}</p>
      </div>
    </div>
  );
}
