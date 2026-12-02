import { Phone, MessageSquare, Calendar } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";
import { trackEvent } from "@/utils/analytics";

/**
 * Sticky Mobile Action Bar: Call | WhatsApp | Enquire
 */
export default function MobileActionBar({ onOpenEnquiry }) {
  const handleWhatsApp = () => {
    trackEvent("whatsapp_click", { location: "mobile_sticky_bar" });
    const msg = encodeURIComponent(
      "Hello Sky Work Construction, I would like details about your residential projects in Bhubaneswar."
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${msg}`, "_blank");
  };

  return (
    <div
      aria-label="Quick contact actions"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-navy border-t border-white/15 px-3 py-2.5 grid grid-cols-3 gap-2 shadow-lift"
    >
      <a
        href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
        onClick={() => trackEvent("call_click", { location: "mobile_sticky_bar" })}
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-pill border border-white/20 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
      >
        <Phone className="w-3.5 h-3.5 text-gold" />
        <span>Call</span>
      </a>

      <button
        type="button"
        onClick={handleWhatsApp}
        className="flex items-center justify-center gap-1.5 py-2.5 rounded-pill bg-success text-white text-xs font-semibold hover:opacity-95 transition-opacity"
      >
        <MessageSquare className="w-3.5 h-3.5" />
        <span>WhatsApp</span>
      </button>

      <button
        type="button"
        onClick={() => onOpenEnquiry()}
        className="btn-gold-shine flex items-center justify-center gap-1.5 py-2.5 rounded-pill text-xs font-bold"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>Enquire</span>
      </button>
    </div>
  );
}
