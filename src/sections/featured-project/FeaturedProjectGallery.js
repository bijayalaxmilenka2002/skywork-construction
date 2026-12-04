import { ChevronLeft, ChevronRight, Home, Maximize2 } from "lucide-react";

export default function FeaturedProjectGallery({
  photos,
  activePhoto,
  onSelectPhoto,
  onPrev,
  onNext,
  onExpand,
}) {
  const currentPhoto = photos[activePhoto] || photos[0];

  return (
    <div className="lg:col-span-7 flex flex-col justify-between gap-4">
      <div className="relative aspect-[16/10] lg:flex-1 lg:min-h-[340px] w-full rounded-[12px] overflow-hidden bg-navy shadow-soft border border-line group">
        <img
          src={currentPhoto.src}
          alt={currentPhoto.alt}
          width={currentPhoto.width}
          height={currentPhoto.height}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
        />

        <div className="absolute bottom-3.5 left-3.5 bg-navy text-white text-xs font-medium px-3.5 py-1.5 rounded-pill border border-white/15 inline-flex items-center gap-2">
          <Home className="w-3.5 h-3.5 text-gold" />
          <span>{currentPhoto.caption}</span>
        </div>

        <button
          type="button"
          onClick={onExpand}
          aria-label="Expand Skywork Gravity gallery image"
          className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-navy hover:bg-navy-900 text-white border border-white/20 flex items-center justify-center transition-colors duration-200"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-3">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous photo"
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-line hover:border-navy text-navy flex items-center justify-center shadow-sm shrink-0 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 flex-1">
          {photos.map((photo, idx) => {
            const isActive = activePhoto === idx;
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => onSelectPhoto(idx)}
                className={`relative aspect-[16/10] rounded-[8px] overflow-hidden border-2 transition-all ${
                  isActive
                    ? "border-gold shadow-soft opacity-100"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next photo"
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-line hover:border-navy text-navy flex items-center justify-center shadow-sm shrink-0 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
