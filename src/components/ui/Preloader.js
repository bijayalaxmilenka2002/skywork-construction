import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/utils/animations";

/**
 * Short Anti-Gravity Page Load Preloader:
 * - Logo rises gently with a translucent cloud fade.
 * - Auto-completes within 850ms (max 1s) and is immediately skippable.
 * - Never blocks progressive enhancement if JS is disabled or reduced motion is on.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    // Only show once per browser session for snappy navigation
    if (sessionStorage.getItem("sw_preloaded")) return;

    setVisible(true);
    sessionStorage.setItem("sw_preloaded", "1");

    const fadeTimer = setTimeout(() => setFading(true), 600);
    const hideTimer = setTimeout(() => setVisible(false), 950);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      onClick={() => setVisible(false)}
      role="status"
      aria-label="Loading Sky Work Construction"
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center bg-navy text-white transition-opacity duration-300 cursor-pointer ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Translucent Cloud Wash */}
      <div
        aria-hidden="true"
        className="w-72 h-72 rounded-full bg-white/10 blur-3xl absolute animate-pulse"
      />

      <div className="relative z-10 flex flex-col items-center gap-4 animate-bounce-none">
        <div className="w-16 h-16 rounded-card bg-white p-2 shadow-soft flex items-center justify-center transform transition-transform duration-700 -translate-y-1">
          <img
            src="/images/optimized/logo-main.webp"
            alt="Sky Work Construction"
            width={56}
            height={52}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="text-center">
          <div className="font-display text-lg tracking-wide text-white">
            Sky Work Construction
          </div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-gold mt-1">
            Tap to skip
          </div>
        </div>
      </div>
    </div>
  );
}
