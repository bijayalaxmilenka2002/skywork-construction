import { useState } from "react";
import {
  Send,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  MessageSquare,
  AlertCircle,
  Building2,
  Hospital,
  Navigation,
  Clock,
} from "lucide-react";
import { COMPANY_INFO, PROJECTS } from "@/data/companyData";
import { trackEvent } from "@/utils/analytics";
import LocationCorridorBanner from "@/components/ui/LocationCorridorBanner";

export default function EnquirySection() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    project: "Cloud Elite",
    consent: true,
    website: "", // Honeypot anti-spam field
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateIndianPhone = (raw) => {
    const cleaned = raw.replace(/[\s\-()]/g, "");
    return /^(\+91|91)?[6-9]\d{9}$/.test(cleaned);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (formData.website) return;

    if (!formData.fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!validateIndianPhone(formData.phone)) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number (+91).");
      return;
    }
    if (!formData.consent) {
      setErrorMsg("Please accept the contact consent checkbox.");
      return;
    }

    setLoading(true);
    trackEvent("form_submit", {
      form_name: "homepage_enquiry",
      project: formData.project,
    });

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      if (typeof window !== "undefined") {
        try {
          window.sessionStorage.setItem("skywork_enquiry_submitted", "1");
        } catch {
          // Ignore storage errors
        }
      }
    }, 450);
  };

  const handleWhatsApp = () => {
    trackEvent("whatsapp_click", {
      location: "enquiry_section",
      project: formData.project,
    });
    const text = encodeURIComponent(
      `Hello Sky Work Construction!\nName: ${formData.fullName || "Prospective Buyer"}\nProject: ${
        formData.project
      }\nPhone: ${formData.phone || "Not specified"}`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${text}`, "_blank");
  };

  const officeMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Plot+No-1220+Satya+Vihar+Rasulgarh+Bhubaneswar+751010+Odisha";
  const officeMapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14969.570182602717!2d85.86178!3d20.29486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19098bc29731ad%3A0xb3fc7a3d3c8c5192!2sRasulgarh%2C%20Bhubaneswar%2C%20Odisha!5e0!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

  return (
    <section id="contact" className="section-pad bg-sand-alt border-t border-line">
      <div className="container-arch space-y-8">
        {/* Top Section Header Row */}
        <div
          data-lift-up
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end"
        >
          <div className="lg:col-span-7 space-y-2.5">
            <div className="eyebrow text-navy-700 flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>Get In Touch</span>
            </div>
            <h2 className="font-display font-semibold text-navy">
              Plan Your Site Visit
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Speak directly with our Bhubaneswar advisory desk for floor plans, site visits, and verified availability.
            </p>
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
                  Satya Vihar, Rasulgarh • Mon–Sun Guided Tours
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Aligned Cards Row: Contact Details (5 Cols) + Enquiry Form (7 Cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 5 Columns: Aligned Contact Card */}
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
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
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

            <div className="pt-2 grid grid-cols-2 gap-3">
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                onClick={() => trackEvent("call_click", { location: "enquiry_card_btn" })}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-pill border border-navy text-navy hover:bg-navy hover:text-white text-xs font-semibold transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Office</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-pill border border-gold text-navy hover:bg-gold/10 text-xs font-semibold transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-gold" />
                <span>Email Desk</span>
              </a>
            </div>
          </div>

          {/* Right 7 Columns: Short Conversion Form */}
          <div
            data-lift-up
            className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft flex flex-col justify-between"
          >
            {submitted ? (
              <div className="text-center py-10 space-y-4 my-auto">
                <div className="w-12 h-12 rounded-full bg-success/15 text-success flex items-center justify-center mx-auto">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-navy">
                  Thank You, {formData.fullName}
                </h3>
                <p className="text-sm text-muted max-w-md mx-auto">
                  Your enquiry for <strong className="text-navy">{formData.project}</strong> is recorded. Our advisor will reach out on{" "}
                  <strong className="text-ink">{formData.phone}</strong>.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="inline-flex items-center justify-center gap-2 bg-success text-white px-5 py-2.5 rounded-pill text-xs font-semibold"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-pill text-xs font-semibold border border-line text-ink hover:bg-sand"
                  >
                    Submit another request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex-1 flex flex-col justify-between gap-5"
                noValidate
              >
                <div className="space-y-5">
                  <div className="border-b border-line pb-4">
                    <h3 className="font-display text-2xl font-semibold text-navy">
                      Request Call Back or Site Visit
                    </h3>
                    <p className="text-xs text-muted mt-1">
                      Leave your details below and we will share verified floor plans and schedule a guided visit.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="flex items-center gap-2 text-xs font-semibold text-error bg-error/10 border border-error/25 px-3.5 py-2.5 rounded-card">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Honeypot anti-spam field */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-card border border-line bg-sand/50 text-sm text-ink focus:outline-none focus:border-navy"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1.5">
                        Phone Number (+91) *
                      </label>
                      <input
                        type="tel"
                        required
                        inputMode="numeric"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full px-4 py-3 rounded-card border border-line bg-sand/50 text-sm text-ink focus:outline-none focus:border-navy"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1.5">
                        Select Project *
                      </label>
                      <select
                        value={formData.project}
                        onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                        className="w-full px-4 py-3 rounded-card border border-line bg-sand/50 text-sm text-ink focus:outline-none focus:border-navy"
                      >
                        {PROJECTS.map((p) => (
                          <option key={p.slug} value={p.name}>
                            {p.name} ({p.status})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-0.5 accent-navy"
                    />
                    <span>
                      I consent to Sky Work Construction contacting me via phone or WhatsApp regarding residential property enquiries.
                    </span>
                  </label>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    data-magnetic
                    className="btn-gold-shine flex-1 py-3 px-6 rounded-pill text-sm font-bold flex items-center justify-center gap-2 shadow-soft disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? "Submitting..." : "Submit Enquiry"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="inline-flex items-center justify-center gap-2 bg-success text-white font-semibold py-3 px-6 rounded-pill text-sm hover:opacity-95 transition-opacity"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Full-Width Office Location Banner */}
        <LocationCorridorBanner
          eyebrow="Registered Office"
          title="Office Location"
          addressLines={[
            "Plot No-1220, Satya Vihar",
            "Rasulgarh, Bhubaneswar - 751010",
          ]}
          googleMapsUrl={officeMapsUrl}
          mapEmbedUrl={officeMapEmbedUrl}
          mapTitle="Sky Work Construction Rasulgarh Office Map"
          highwayLabel="NH-16"
          centerPin={{ name: "Sky Work Office", sub: "Satya Vihar, Rasulgarh" }}
          centerIcon={Building2}
          landmarks={[
            { icon: Navigation, name: "Vani Vihar", detail: "NH-16 Corridor" },
            { icon: Hospital, name: "Hi-Tech Medical", detail: "Satya Vihar" },
            { icon: MapPin, name: "Rasulgarh Square", detail: "NH-16 & NH-316" },
          ]}
        />
      </div>
    </section>
  );
}
