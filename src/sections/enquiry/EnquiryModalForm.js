import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, MessageSquare, Send } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import { trackEvent } from "@/utils/analytics";
import { validateIndianPhone } from "@/utils/validation";
import ActionButton from "@/components/ui/ActionButton";

export default function EnquiryModalForm({ defaultProject, onClose, onSubmitted }) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    project: defaultProject || "Skywork Gravity",
    consent: true,
    website: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (defaultProject) {
      setFormData((prev) => ({ ...prev, project: defaultProject }));
    }
  }, [defaultProject]);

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
      }.\nName: ${formData.fullName || "Enquirer"}\nPhone: ${formData.phone || "Not provided"}`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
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
            <ActionButton variant="whatsapp" size="sm" onClick={handleWhatsApp} className="px-5">
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </ActionButton>
            <ActionButton
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="bg-white px-5"
            >
              Close
            </ActionButton>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="pr-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold block">
              Quick Callback Form
            </span>
            <h4
              id="enquiry-modal-heading"
              className="font-display text-xl sm:text-2xl font-semibold text-navy mt-0.5"
            >
              Request Call Back or Site Visit
            </h4>
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 text-xs font-semibold text-error bg-error/10 border border-error/25 px-3.5 py-2.5 rounded-card">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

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
            <label className="block text-xs font-semibold text-navy mb-1">Full Name *</label>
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
            <ActionButton type="submit" disabled={isSubmitting} className="flex-1 px-5 text-sm">
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? "Submitting..." : "Confirm Site Visit"}</span>
            </ActionButton>

            <ActionButton variant="whatsapp" onClick={handleWhatsApp} className="px-5 text-sm">
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </ActionButton>
          </div>
        </form>
      )}
    </div>
  );
}
