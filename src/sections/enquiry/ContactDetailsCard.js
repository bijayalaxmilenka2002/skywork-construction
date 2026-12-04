import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { trackEvent } from "@/utils/analytics";
import ActionButton from "@/components/ui/ActionButton";

export default function ContactDetailsCard() {
  const cleanPhone = COMPANY_INFO.phone.replace(/\s+/g, "");

  return (
    <div
      data-lift-up
      className="lg:col-span-5 bg-white rounded-card p-6 sm:p-8 border border-line shadow-soft flex flex-col justify-between gap-6"
    >
      <div className="space-y-5">
        <div className="border-b border-line pb-4">
          <h3 className="font-display text-2xl font-semibold text-navy">
            Direct Contact Details
          </h3>
          <p className="text-xs text-muted mt-1">
            Reach our Bhubaneswar office directly by phone, email, or walk-in.
          </p>
        </div>

        <div className="divide-y divide-line text-sm">
          <div className="flex items-start gap-3.5 pb-4">
            <span className="w-9 h-9 rounded-full bg-sand text-navy-700 border border-line flex items-center justify-center shrink-0 mt-0.5">
              <Phone className="w-4 h-4 text-gold" />
            </span>
            <div className="min-w-0">
              <span className="block text-[11px] uppercase tracking-wider text-muted font-semibold">
                Phone {COMPANY_INFO.phonePlaceholderNote}
              </span>
              <a
                href={`tel:${cleanPhone}`}
                onClick={() => trackEvent("call_click", { location: "enquiry_section" })}
                className="font-semibold text-navy hover:text-navy-700 text-base mt-0.5 inline-block"
              >
                {COMPANY_INFO.phone}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5 py-4">
            <span className="w-9 h-9 rounded-full bg-sand text-navy-700 border border-line flex items-center justify-center shrink-0 mt-0.5">
              <Mail className="w-4 h-4 text-gold" />
            </span>
            <div className="min-w-0">
              <span className="block text-[11px] uppercase tracking-wider text-muted font-semibold">
                Email
              </span>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-semibold text-navy hover:text-navy-700 break-all mt-0.5 inline-block"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5 pt-4">
            <span className="w-9 h-9 rounded-full bg-sand text-navy-700 border border-line flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-4 h-4 text-gold" />
            </span>
            <div className="min-w-0">
              <span className="block text-[11px] uppercase tracking-wider text-muted font-semibold">
                Registered Office
              </span>
              <span className="text-ink leading-relaxed block mt-0.5">
                {COMPANY_INFO.address}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <ActionButton
          variant="outline"
          size="md"
          href={`tel:${cleanPhone}`}
          onClick={() => trackEvent("call_click", { location: "enquiry_card_btn" })}
          className="text-xs px-4"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call Office</span>
        </ActionButton>
        <ActionButton
          variant="gold-outline"
          size="md"
          href={`mailto:${COMPANY_INFO.email}`}
          className="text-xs px-4"
        >
          <Mail className="w-3.5 h-3.5 text-gold" />
          <span>Email Desk</span>
        </ActionButton>
      </div>
    </div>
  );
}
