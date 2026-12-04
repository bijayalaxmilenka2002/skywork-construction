import Link from "next/link";

const VARIANT_CLASSES = {
  primary:
    "btn-gold-shine rounded-pill font-bold shadow-soft inline-flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50",
  outline:
    "rounded-pill border border-navy text-navy hover:bg-navy hover:text-white font-semibold inline-flex items-center justify-center gap-2 transition-colors",
  "gold-outline":
    "rounded-pill border border-gold text-navy hover:bg-gold/10 font-semibold inline-flex items-center justify-center gap-2 transition-colors",
  whatsapp:
    "rounded-pill bg-success text-white font-semibold hover:opacity-95 inline-flex items-center justify-center gap-2 transition-opacity",
  ghost:
    "rounded-pill border border-line text-ink hover:bg-sand font-semibold inline-flex items-center justify-center gap-2 transition-colors",
};

const SIZE_CLASSES = {
  sm: "py-2.5 px-4 text-xs",
  md: "py-3 px-6 text-xs sm:text-sm",
  lg: "py-3.5 px-7 text-sm",
};

/**
 * Reusable pill action CTA supporting Next.js Link, external links, or button clicks.
 */
export default function ActionButton({
  href,
  external = false,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  children,
  onClick,
  disabled = false,
  ...rest
}) {
  const classes = `${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`.trim();

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={onClick}
          {...rest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
}
