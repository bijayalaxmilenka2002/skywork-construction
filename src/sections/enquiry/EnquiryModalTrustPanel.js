import { Calendar, MapPin, Phone, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { trackEvent } from "@/utils/analytics";

export default function EnquiryModalTrustPanel() {
  return (
    <div className="md:col-span-5 bg-navy text-white relative overflow-hidden p-6 sm:p-7 flex flex-col justify-between gap-6">
      <img
        src="/images/optimized/sky-greens.webp"
        alt="Sky Work Construction Luxury Duplex Villa"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/85 to-navy"
      />

      <div className="relative z-10 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[8px] bg-white p-1 flex items-center justify-center shrink-0">
            <img
              src="/images/optimized/logo-main.webp"
              alt="Sky Work Construction"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="font-display font-semibold text-base text-white block">
              Sky Work
            </span>
            <span className="text-[9px] uppercase tracking-[0.22em] text-gold font-semibold block">
              CONSTRUCTION
            </span>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
            <Calendar className="w-3.5 h-3.5" />
            <span>Site Visit Booking</span>
          </span>
          <h3
            id="enquiry-modal-heading"
            className="font-display text-2xl sm:text-[26px] font-semibold text-white leading-tight"
          >
            Schedule a Site Visit in Bhubaneswar
          </h3>
          <p className="text-xs text-white/80 leading-relaxed">
            Visit Skywork Gravity in Gohira Chak or inspect residential plots at Skywork Nilakantha in Nilakantheswar with our team.
          </p>
        </div>

        <ul className="space-y-2.5 pt-2 text-xs text-white/90">
          <li className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
            <span>ORERA Compliant &amp; Itemized Costing</span>
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gold shrink-0" />
            <span>Prime Janla, Gohira Chak &amp; Infocity-2 Hubs</span>
          </li>
        </ul>
      </div>

      <div className="relative z-10 pt-4 border-t border-white/15">
        <span className="block text-[10px] uppercase tracking-[0.14em] text-white/60 font-semibold">
          Direct Advisory Desk
        </span>
        <a
          href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
          onClick={() => trackEvent("call_click", { location: "enquiry_modal_panel" })}
          className="inline-flex items-center gap-2 text-sm font-bold text-gold hover:text-gold-light mt-1 transition-colors"
        >
          <Phone className="w-4 h-4" />
          <span>{COMPANY_INFO.phone}</span>
        </a>
      </div>
    </div>
  );
}
