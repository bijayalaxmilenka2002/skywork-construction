import { useState } from "react";
import { AlertCircle, Calendar, CheckCircle2, Download, MessageSquare } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { trackEvent } from "@/utils/analytics";
import { validateIndianPhone } from "@/utils/validation";
import ActionButton from "@/components/ui/ActionButton";

export default function ProjectEnquirySidebar({ project, onOpenBrochure }) {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    consent: true,
    website: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (formState.website) return;

    if (!formState.name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!validateIndianPhone(formState.phone)) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number (+91).");
      return;
    }
    if (!formState.consent) {
      setErrorMsg("Please accept contact consent.");
      return;
    }

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formState.name,
          phone: formState.phone,
          topic: project.name,
          query: `Site visit enquiry from ${project.name} page`,
          source: "project_detail",
          website: formState.website,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(json.error || "Unable to submit request. Please try again.");
        return;
      }
      trackEvent("form_submit", {
        form_name: "project_detail_enquiry",
        project: project.name,
      });
      setSubmitted(true);
    } catch {
      setErrorMsg("Network error submitting request. Please try again.");
    }
  };

  const handleWhatsApp = () => {
    trackEvent("whatsapp_click", {
      location: "project_detail",
      project: project.name,
    });
    if (!submitted && !formState.website && formState.name.trim() && validateIndianPhone(formState.phone)) {
      fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          fullName: formState.name,
          phone: formState.phone,
          topic: `${project.name} (WhatsApp)`,
          query: `WhatsApp enquiry from ${project.name} page`,
          source: "project_detail_whatsapp",
          website: formState.website,
        }),
      }).catch(() => {});
    }
    const text = encodeURIComponent(
      `Hello Sky Work Construction! I would like to book a site visit for ${
        project.name
      }.\nName: ${formState.name || "Enquirer"}\nPhone: ${
        formState.phone || "Not specified"
      }`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
      <div className="bg-white p-6 rounded-card border border-line shadow-soft space-y-5">
        <div className="border-b border-line pb-4">
          <div className="eyebrow text-navy-700 text-[11px]">Enquire Now</div>
          <h3 className="font-display text-xl font-semibold text-navy mt-1">
            Book Visit — {project.name}
          </h3>
        </div>

        {submitted ? (
          <div className="text-center py-4 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-success mx-auto" />
            <h4 className="font-display text-lg font-semibold text-navy">
              Request Confirmed
            </h4>
            <p className="text-xs text-muted">
              Our advisor will contact you on {formState.phone}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleEnquirySubmit} className="space-y-3.5" noValidate>
            {errorMsg && (
              <div className="flex items-center gap-2 text-xs font-semibold text-error bg-error/10 border border-error/25 px-3 py-2 rounded-card">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <input
              type="text"
              tabIndex={-1}
              value={formState.website}
              onChange={(e) => setFormState({ ...formState, website: e.target.value })}
              className="hidden"
              aria-hidden="true"
            />

            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Name *</label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 rounded-card border border-line bg-sand/50 text-xs focus:outline-none focus:border-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy mb-1">
                Phone (+91) *
              </label>
              <input
                type="tel"
                required
                inputMode="numeric"
                value={formState.phone}
                onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                placeholder="+91 98XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-card border border-line bg-sand/50 text-xs focus:outline-none focus:border-navy"
              />
            </div>

            <label className="flex items-start gap-2 text-[11px] text-muted cursor-pointer">
              <input
                type="checkbox"
                checked={formState.consent}
                onChange={(e) => setFormState({ ...formState, consent: e.target.checked })}
                className="mt-0.5 accent-navy"
              />
              <span>I agree to receive project updates via call/WhatsApp.</span>
            </label>

            <ActionButton type="submit" size="sm" className="w-full py-3">
              <Calendar className="w-4 h-4" />
              <span>Book Site Visit</span>
            </ActionButton>

            <ActionButton
              variant="whatsapp"
              size="sm"
              onClick={handleWhatsApp}
              className="w-full"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </ActionButton>
          </form>
        )}

        {project.brochureUrl && (
          <ActionButton
            variant="outline"
            size="sm"
            onClick={onOpenBrochure}
            className="w-full"
          >
            <Download className="w-4 h-4" />
            <span>Download Brochure PDF</span>
          </ActionButton>
        )}
      </div>
    </aside>
  );
}
