import { useEffect, useState } from "react";
import { X, CheckCircle, Send, MessageSquare, AlertCircle } from "lucide-react";
import { COMPANY_INFO, PROJECTS } from "@/data/companyData";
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
    project: defaultProject || "Cloud Elite",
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

    // Honeypot check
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
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-navy-900/80 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto bg-sand rounded-card shadow-lift border border-gold/40">
        <div className="sticky top-0 z-10 bg-navy px-6 py-4 text-white flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.16em] text-gold font-bold">
              Priority Enquiry • Sky Work Construction
            </div>
            <h3 id="enquiry-modal-heading" className="font-display text-xl sm:text-2xl font-semibold text-white">
              Book a Guided Site Visit
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-card text-white/75 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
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
                  placeholder="Enter your name"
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
                  I authorize Sky Work Construction to contact me via call or WhatsApp regarding this site visit request.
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
