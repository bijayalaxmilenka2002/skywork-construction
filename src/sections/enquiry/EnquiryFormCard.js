import { useState } from "react";
import { AlertCircle, CheckCircle, MessageSquare, Send } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import { trackEvent } from "@/utils/analytics";
import { validateIndianPhone } from "@/utils/validation";
import ActionButton from "@/components/ui/ActionButton";

export default function EnquiryFormCard() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    project: "Skywork Gravity",
    consent: true,
    website: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (formData.website) return;

    if (!formData.fullName.trim()) return setErrorMsg("Please enter your full name.");
    if (!validateIndianPhone(formData.phone)) return setErrorMsg("Please enter a valid 10-digit Indian mobile number (+91).");
    if (!formData.consent) return setErrorMsg("Please accept the contact consent checkbox.");

    setLoading(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          topic: formData.project,
          query: `Callback / Site Visit request for ${formData.project}`,
          source: "enquiry_section",
          website: formData.website,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) return setErrorMsg(json.error || "Unable to submit enquiry. Please try again.");
      trackEvent("form_submit", { form_name: "homepage_enquiry", project: formData.project });
      setSubmitted(true);
      if (typeof window !== "undefined") window.__skyworkEnquirySubmitted = true;
    } catch {
      setErrorMsg("Network error submitting enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    trackEvent("whatsapp_click", {
      location: "enquiry_section",
      project: formData.project,
    });
    if (!submitted && !formData.website && formData.fullName.trim() && validateIndianPhone(formData.phone)) {
      fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          topic: `${formData.project} (WhatsApp)`,
          query: `WhatsApp enquiry initiated for ${formData.project}`,
          source: "enquiry_section_whatsapp",
          website: formData.website,
        }),
      }).catch(() => {});
    }
    const text = encodeURIComponent(
      `Hello Sky Work Construction!\nName: ${formData.fullName || "Prospective Buyer"}\nProject: ${
        formData.project
      }\nPhone: ${formData.phone || "Not specified"}`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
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
            <ActionButton variant="whatsapp" size="sm" onClick={handleWhatsApp} className="px-5">
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </ActionButton>
            <ActionButton variant="ghost" size="sm" onClick={() => setSubmitted(false)} className="px-5">
              Submit another request
            </ActionButton>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between gap-5" noValidate>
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
              <label className="block text-xs font-semibold text-navy mb-1.5">Full Name *</label>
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
            <ActionButton
              type="submit"
              disabled={loading}
              data-magnetic
              className="flex-1 text-sm"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? "Submitting..." : "Submit Enquiry"}</span>
            </ActionButton>

            <ActionButton variant="whatsapp" onClick={handleWhatsApp} className="text-sm">
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </ActionButton>
          </div>
        </form>
      )}
    </div>
  );
}
