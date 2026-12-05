import Link from "next/link";
import { ArrowRight, Calendar, Phone, X } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { NAV_LINKS, PROJECT_CATEGORY_NAV } from "@/data/navigation";
import { trackEvent } from "@/utils/analytics";
import ActionButton from "@/components/ui/ActionButton";

export default function MobileNavDrawer({
  isOpen,
  pathname,
  onClose,
  onOpenEnquiry,
}) {
  if (!isOpen) return null;

  return (
    <div
      id="mobile-nav-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 xl:hidden flex justify-end"
    >
      <div onClick={onClose} className="fixed inset-0 bg-navy-900/80" />

      <div className="relative z-10 w-full max-w-sm bg-sand text-ink h-full shadow-lift flex flex-col justify-between overflow-y-auto p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-line">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/optimized/logo-main.webp"
                alt="Sky Work Construction"
                width={36}
                height={33}
                className="w-9 h-9 object-contain"
              />
              <div>
                <div className="font-display font-semibold text-base text-navy">
                  Sky Work
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted font-semibold">
                  Construction
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-card text-navy hover:bg-sand-alt transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-line">
            {NAV_LINKS.map((link, idx) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={`flex items-center justify-between py-4 text-base font-semibold transition-colors ${
                      isActive ? "text-navy-700" : "text-ink hover:text-navy"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-gold tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{link.label}</span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-muted" />
                  </Link>
                  {link.hasDropdown && (
                    <div className="pl-7 pb-3 space-y-1.5">
                      {PROJECT_CATEGORY_NAV.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="flex items-center justify-between py-2 px-3 rounded-card bg-white border border-line text-xs font-semibold text-navy hover:border-navy transition-colors"
                        >
                          <span>{sub.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-gold" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <ActionButton
            onClick={() => {
              onClose();
              onOpenEnquiry();
            }}
            size="lg"
            className="w-full"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Site Visit</span>
          </ActionButton>
        </div>

        <div className="pt-6 border-t border-line text-xs text-muted space-y-2">
          <div className="font-semibold text-navy">IRC Village Office</div>
          <p>{COMPANY_INFO.address}</p>
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
            onClick={() => trackEvent("call_click", { location: "mobile_drawer" })}
            className="inline-flex items-center gap-1.5 text-navy font-bold"
          >
            <Phone className="w-3.5 h-3.5 text-gold" />
            <span>{COMPANY_INFO.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
