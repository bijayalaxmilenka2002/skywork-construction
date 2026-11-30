import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Tag } from "lucide-react";
import Image from "next/image";

export default function LightboxModal({ isOpen, images = [], currentIndex = 0, onClose, onIndexChange }) {
  if (!isOpen || images.length === 0) return null;

  const current = images[currentIndex] || images[0];

  const handlePrev = () => {
    onIndexChange((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onIndexChange((currentIndex + 1) % images.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in fade-in duration-200">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        aria-label="Close"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev button */}
      <button
        onClick={handlePrev}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next button */}
      <button
        onClick={handleNext}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main image view */}
      <div className="max-w-5xl w-full flex flex-col items-center">
        <div className="relative w-full h-[65vh] sm:h-[75vh]">
          <Image
            src={current.image || current.src}
            alt={current.title || "Sky Work Construction"}
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Caption */}
        <div className="text-center mt-4 text-white space-y-1 max-w-xl">
          <div className="flex items-center justify-center space-x-2 text-xs text-brand-400 font-bold uppercase tracking-wider">
            <Tag className="w-3.5 h-3.5" />
            <span>{current.category || current.project || "Sky Work Showcase"}</span>
            <span>•</span>
            <span>
              {currentIndex + 1} of {images.length}
            </span>
          </div>
          <h4 className="text-lg font-bold">{current.title}</h4>
          {current.desc && <p className="text-xs text-slate-300">{current.desc}</p>}
        </div>
      </div>
    </div>
  );
}
