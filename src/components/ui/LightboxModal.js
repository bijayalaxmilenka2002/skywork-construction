import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function LightboxModal({
  isOpen,
  images = [],
  currentIndex = 0,
  onClose,
  onIndexChange,
}) {
  useEffect(() => {
    if (!isOpen || images.length === 0) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")
        onIndexChange((currentIndex - 1 + images.length) % images.length);
      if (e.key === "ArrowRight")
        onIndexChange((currentIndex + 1) % images.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, currentIndex, images.length, onClose, onIndexChange]);

  if (!isOpen || images.length === 0) return null;
  const current = images[currentIndex] || images[0];

  const handlePrev = () => {
    onIndexChange((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onIndexChange((currentIndex + 1) % images.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gallery Lightbox"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/95 backdrop-blur-md p-4 transition-opacity duration-300"
      onClick={onClose}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        aria-label="Close lightbox"
      >
        <X className="w-5 h-5" />
      </button>

      {images.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      {images.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Next image"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl w-full flex flex-col items-center px-8 sm:px-14 animate-in fade-in zoom-in-95 duration-300"
      >
        <img
          src={current.image || current.src}
          alt={current.alt || current.title || "Sky Work Construction"}
          className="max-h-[70vh] w-auto max-w-full object-contain rounded-card shadow-lift"
        />

        <div className="text-center mt-4 text-white space-y-1 max-w-xl">
          <div className="text-[11px] text-gold font-semibold uppercase tracking-[0.14em]">
            {current.category || current.project || "Gallery"} • {currentIndex + 1} /{" "}
            {images.length}
          </div>
          <h4 className="font-display text-lg font-semibold">{current.title}</h4>
          {current.desc && (
            <p className="text-xs text-white/75 leading-relaxed">{current.desc}</p>
          )}
        </div>
      </div>
    </div>
  );
}
