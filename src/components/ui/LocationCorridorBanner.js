import { useState } from "react";
import { Building2, ExternalLink, MapPin } from "lucide-react";

/**
 * Full-width editorial location banner pairing a deep navy address panel
 * with an NH-16 vector corridor diagram that toggles to a live Google Map.
 */
export default function LocationCorridorBanner({
  eyebrow = "Location",
  title = "Project Location",
  addressLines = [],
  googleMapsUrl,
  mapEmbedUrl,
  mapTitle = "Location Map",
  highwayLabel = "NH-16",
  centerPin = { name: "", sub: "" },
  landmarks = [],
  centerIcon: CenterIcon = Building2,
  defaultShowLiveMap = false,
}) {
  const [showLiveMap, setShowLiveMap] = useState(defaultShowLiveMap);

  const slotPositions = [
    "md:absolute md:top-[36%] md:left-[10%]",
    "md:absolute md:top-[12%] md:right-[18%]",
    "md:absolute md:bottom-[14%] md:right-[10%]",
  ];

  return (
    <div
      data-lift-up
      className="bg-white rounded-[12px] overflow-hidden border border-line shadow-soft grid grid-cols-1 lg:grid-cols-12"
    >
      {/* Left Navy Panel */}
      <div className="lg:col-span-4 bg-navy text-white p-6 sm:p-8 flex flex-col justify-center relative overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 180 90"
          fill="none"
          className="absolute bottom-0 right-2 w-40 h-20 text-gold/25 pointer-events-none"
        >
          <path
            d="M10 88V44H34V88M42 88V24H72V88M80 88V14H116V88M124 88V36H156V88M48 34H66M48 44H66M88 26H108M88 38H108M88 50H108"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>

        <div className="relative z-10 space-y-4">
          <div className="eyebrow text-gold flex items-center gap-2 text-[11px]">
            <MapPin className="w-3.5 h-3.5" />
            <span>{eyebrow}</span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            {title}
          </h3>

          <div className="flex items-start gap-2 text-xs sm:text-sm text-white/85">
            <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            <span>
              {addressLines.map((line, idx) => (
                <span key={line}>
                  {line}
                  {idx < addressLines.length - 1 && <br />}
                </span>
              ))}
            </span>
          </div>

          <div className="pt-1 flex flex-wrap items-center gap-2.5">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-pill border border-gold text-white hover:bg-gold hover:text-white text-xs font-semibold transition-colors duration-200"
            >
              <span>Open in Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setShowLiveMap((prev) => !prev)}
              className="text-[11px] font-medium text-white/75 hover:text-gold underline underline-offset-4 transition-colors"
            >
              {showLiveMap ? "Corridor Diagram" : "Interactive Map"}
            </button>
          </div>
        </div>
      </div>

      {/* Right Corridor Map Visual / Toggleable Live Google Map */}
      <div className="lg:col-span-8 relative min-h-[280px] sm:min-h-[300px] bg-[#F5F7F2] overflow-hidden">
        {showLiveMap ? (
          <iframe
            src={mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "300px" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={mapTitle}
            className="w-full h-full block"
          />
        ) : (
          <div className="relative w-full h-full min-h-[280px] sm:min-h-[300px] p-4 sm:p-6 flex items-center justify-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 800 260"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
            >
              <rect width="800" height="260" fill="#F4F6F0" />
              <path d="M0 0H260L190 260H0V0Z" fill="#E9EFE3" />
              <path d="M560 0H800V160L620 260H450L560 0Z" fill="#EAF0E4" />

              <path
                d="M120 40L320 140M280 20L360 240M500 30L430 240M640 80L740 220"
                stroke="#FFFFFF"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M40 180C180 150 280 120 390 155"
                stroke="#FFFFFF"
                strokeWidth="5"
                fill="none"
              />

              <path
                d="M110 260C250 220 480 125 690 0"
                stroke="#F4D06F"
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M110 260C250 220 480 125 690 0"
                stroke="#C8963E"
                strokeWidth="2"
                strokeDasharray="6 6"
                fill="none"
              />
            </svg>

            {/* Compass North Indicator */}
            <div
              aria-hidden="true"
              className="absolute top-3.5 right-4 flex flex-col items-center text-[10px] font-bold text-navy"
            >
              <span>N</span>
              <span className="w-0 h-0 border-l-[4px] border-r-[4px] border-b-[9px] border-l-transparent border-r-transparent border-b-gold mt-0.5" />
            </div>

            {/* Highway Badge */}
            <div className="hidden md:inline-flex items-center px-2.5 py-1 rounded bg-[#F4D06F] border border-gold text-[11px] font-bold text-navy shadow-sm absolute top-[46%] left-[56%] -translate-y-1/2">
              {highwayLabel}
            </div>

            {/* Floating Landmark Pins */}
            <div className="relative z-10 w-full h-full grid grid-cols-1 sm:grid-cols-2 md:block gap-2.5">
              {/* Primary Highlight Center Pin */}
              <div className="md:absolute md:top-[28%] md:left-[38%] inline-flex flex-col items-center">
                <div className="bg-navy text-white rounded-card px-3.5 py-2 shadow-soft inline-flex items-center gap-2 border border-gold/40 w-full md:w-auto">
                  <CenterIcon className="w-4 h-4 text-gold shrink-0" />
                  <div className="text-xs leading-tight">
                    <div className="font-bold">{centerPin.name}</div>
                    <div className="text-[11px] text-gold">{centerPin.sub}</div>
                  </div>
                </div>
                <span className="hidden md:flex w-4 h-4 rounded-full bg-gold border-2 border-navy mt-1 shadow-sm" />
              </div>

              {landmarks.slice(0, 3).map((item, idx) => {
                const Icon = item.icon || MapPin;
                return (
                  <div
                    key={item.name}
                    className={`${slotPositions[idx] || ""} bg-white rounded-card px-3 py-2 shadow-soft border border-line inline-flex items-center gap-2.5`}
                  >
                    <span className="w-7 h-7 rounded-full bg-sand text-navy-700 flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <div className="text-xs leading-tight">
                      <div className="font-bold text-navy">{item.name}</div>
                      {item.detail && (
                        <div className="text-[11px] text-muted">{item.detail}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
