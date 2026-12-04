import { useEffect, useState } from "react";
import {
  X,
  CheckCircle,
  Send,
  MessageSquare,
  AlertCircle,
  Phone,
  ShieldCheck,
  MapPin,
  Calendar,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import { trackEvent } from "@/utils/analytics";

export default function EnquiryModal({
  isOpen,
  onClose,
  onSubmitted,
  defaultProject = "",
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    project: defaultProject || "Skywork Gravity",
    consent: true,
    website: "", // Honeypot spam field
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (defaultProject) {
      setFormData((prev) => ({ ...prev, project: defaultProject }));
    }
  }, [defaultProject]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
      setErrorMsg("Please accept the contact consent checkbox to proceed.");
      return;
    }

    setIsSubmitting(true);
    trackEvent("form_submit", {
      form_name: "site_visit_modal",
      project: formData.project,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSubmitted) onSubmitted();
    }, 450);
  };

  const handleWhatsApp = () => {
    trackEvent("whatsapp_click", { location: "enquiry_modal", project: formData.project });
    const text = encodeURIComponent(
      `Hello Sky Work Construction, I would like to book a site visit for ${
        formData.project
      }.\nName: ${formData.fullName || "Enquirer"}\nPhone: ${
        formData.phone || "Not provided"
      }`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-heading"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-navy-900/80 transition-opacity duration-200"
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white rounded-[14px] shadow-lift border border-gold/40 grid grid-cols-1 md:grid-cols-12">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-sand md:bg-sand/90 hover:bg-navy hover:text-white text-navy border border-line flex items-center justify-center transition-colors shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Architectural Trust Panel */}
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

        {/* Right Conversion Form */}
        <div className="md:col-span-7 p-6 sm:p-8 bg-sand/40 flex flex-col justify-center">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-success/15 text-success flex items-center justify-center mx-auto">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h4 className="font-display text-2xl font-semibold text-navy">
                Site Visit Request Confirmed
              </h4>
              <p className="text-sm text-muted max-w-sm mx-auto">
                Thank you, {formData.fullName}. Our housing advisor will reach out on{" "}
                <strong className="text-ink">{formData.phone}</strong> regarding{" "}
                <strong className="text-navy">{formData.project}</strong>.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex items-center justify-center gap-2 bg-success text-white px-5 py-2.5 rounded-pill text-xs font-semibold hover:opacity-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    onClose();
                  }}
                  className="px-5 py-2.5 rounded-pill text-xs font-semibold border border-line bg-white text-ink hover:bg-sand-alt"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="pr-8">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold block">
                  Quick Callback Form
                </span>
                <h4 className="font-display text-xl sm:text-2xl font-semibold text-navy mt-0.5">
                  Request Call Back or Site Visit
                </h4>
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 text-xs font-semibold text-error bg-error/10 border border-error/25 px-3.5 py-2.5 rounded-card">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Honeypot field */}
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
                <label className="block text-xs font-semibold text-navy mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 rounded-card border border-line bg-white text-sm text-ink focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Mobile Number (+91) *
                </label>
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-card border border-line bg-white text-sm text-ink focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Project of Interest *
                </label>
                <select
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-card border border-line bg-white text-sm text-ink focus:outline-none focus:border-navy"
                >
                  {PROJECTS.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name} — {p.locality}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-0.5 accent-navy"
                />
                <span>
                  I authorize Sky Work Construction to contact me via call or WhatsApp regarding this enquiry.
                </span>
              </label>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-gold-shine flex-1 py-3 px-5 rounded-pill text-sm font-bold flex items-center justify-center gap-2 shadow-soft disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Submitting..." : "Confirm Site Visit"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex items-center justify-center gap-2 bg-success text-white font-semibold px-5 py-3 rounded-pill text-sm hover:opacity-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
