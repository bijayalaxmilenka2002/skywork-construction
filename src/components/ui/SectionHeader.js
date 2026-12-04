/**
 * Standardized editorial section header with gold accent dash, display heading,
 * and optional supporting copy.
 */
export default function SectionHeader({
  eyebrow,
  title,
  description = "",
  align = "left",
  dark = false,
  className = "",
  dataLift = false,
}) {
  const isCentered = align === "center";
  const eyebrowColor = dark ? "text-gold" : "text-navy-700";
  const headingColor = dark ? "text-white" : "text-navy";
  const descColor = dark ? "text-white/80" : "text-muted";

  return (
    <div
      data-lift-up={dataLift ? true : undefined}
      className={`space-y-3 ${isCentered ? "text-center mx-auto max-w-2xl" : ""} ${className}`.trim()}
    >
      {eyebrow && (
        <div
          className={`eyebrow ${eyebrowColor} flex items-center gap-3 ${
            isCentered ? "justify-center" : ""
          }`.trim()}
        >
          <span className="w-7 h-[1.5px] bg-gold shrink-0" />
          <span>{eyebrow}</span>
        </div>
      )}

      {title && (
        <h2 className={`font-display font-semibold ${headingColor}`}>{title}</h2>
      )}

      {description && (
        <p className={`text-sm sm:text-base ${descColor} leading-relaxed`.trim()}>
          {description}
        </p>
      )}
    </div>
  );
}
