import { Building2, Clock, MapPin, Navigation } from "lucide-react";
import { OFFICE_LOCATION_BANNER } from "@/data/company";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";
import LocationCorridorBanner from "@/components/ui/LocationCorridorBanner";
import ContactDetailsCard from "./ContactDetailsCard";
import EnquiryFormCard from "./EnquiryFormCard";

const OFFICE_ICON_MAP = {
  navigation: Navigation,
  building: Building2,
  mapPin: MapPin,
};

export default function EnquirySection() {
  return (
    <SectionContainer
      id="contact"
      bg="sand-alt"
      className="border-t border-line"
      containerClassName="space-y-8"
    >
      <div
        data-lift-up
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end"
      >
        <div className="lg:col-span-7">
          <SectionHeader
            eyebrow="Get In Touch"
            title="Plan Your Site Visit"
            description="Speak directly with our Bhubaneswar advisory desk for floor plans, site visits, and verified availability."
            className="space-y-2.5"
          />
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white rounded-card px-5 py-4 border border-line shadow-soft flex items-center gap-4">
            <div className="w-11 h-11 rounded-card bg-sand border border-line flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-gold" />
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                Advisory Desk
              </span>
              <p className="font-display text-base sm:text-lg font-bold text-navy leading-snug">
                Direct Office &amp; Site Visits
              </p>
              <p className="text-[11px] text-muted truncate">
                N1/102, IRC Village, Bhubaneswar - 751015 • Mon–Sun Guided Tours
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <ContactDetailsCard />
        <EnquiryFormCard />
      </div>

      <LocationCorridorBanner
        eyebrow={OFFICE_LOCATION_BANNER.eyebrow}
        title={OFFICE_LOCATION_BANNER.title}
        addressLines={OFFICE_LOCATION_BANNER.addressLines}
        googleMapsUrl={OFFICE_LOCATION_BANNER.googleMapsUrl}
        mapEmbedUrl={OFFICE_LOCATION_BANNER.mapEmbedUrl}
        mapTitle={OFFICE_LOCATION_BANNER.mapTitle}
        highwayLabel={OFFICE_LOCATION_BANNER.highwayLabel}
        centerPin={OFFICE_LOCATION_BANNER.centerPin}
        centerIcon={Building2}
        defaultShowLiveMap
        landmarks={OFFICE_LOCATION_BANNER.landmarks.map((item) => ({
          icon: OFFICE_ICON_MAP[item.iconKey] || MapPin,
          name: item.name,
          detail: item.detail,
        }))}
      />
    </SectionContainer>
  );
}
