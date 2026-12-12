import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, MessageSquare, Send } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { ENQUIRY_INFO_OPTIONS } from "@/data/faqs";
import { trackEvent } from "@/utils/analytics";
import { validateIndianPhone } from "@/utils/validation";
import ActionButton from "@/components/ui/ActionButton";

function resolveTopicId(defaultProject = "") {
  return String(defaultProject).toLowerCase().includes("nilakantha")
    ? "skywork-nilakantha-plots"
    : ENQUIRY_INFO_OPTIONS[0].id;
}

export default function EnquiryModalForm({ defaultProject, onClose, onSubmitted }) {
  const initialOption = ENQUIRY_INFO_OPTIONS.find((o) => o.id === resolveTopicId(defaultProject)) || ENQUIRY_INFO_OPTIONS[0];
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    topicId: initialOption.id,
    query: initialOption.sampleQuery,
    consent: true,
    website: "",
  });
  const [queryEdited, setQueryEdited] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!defaultProject) return;
    const matched = ENQUIRY_INFO_OPTIONS.find((o) => o.id === resolveTopicId(defaultProject));
    if (matched) {
      setFormData((prev) => ({
        ...prev,
        topicId: matched.id,
        query: queryEdited ? prev.query : matched.sampleQuery,
      }));
    }
  }, [defaultProject, queryEdited]);

  const activeTopic = ENQUIRY_INFO_OPTIONS.find((o) => o.id === formData.topicId) || ENQUIRY_INFO_OPTIONS[0];

  const handleTopicChange = (nextId) => {
    const selected = ENQUIRY_INFO_OPTIONS.find((o) => o.id === nextId);
    setFormData((prev) => ({
      ...prev,
      topicId: nextId,
      query: nextId === "custom" ? (queryEdited ? prev.query : "") : (queryEdited && prev.query.trim() ? prev.query : selected?.sampleQuery || ""),
    }));
    if (nextId === "custom" && !queryEdited) setQueryEdited(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (formData.website) return;

    if (!formData.fullName.trim()) return setErrorMsg("Please enter your full name.");
    if (!validateIndianPhone(formData.phone)) return setErrorMsg("Please enter a valid 10-digit Indian mobile number (+91).");
    if (formData.topicId === "custom" && !formData.query.trim()) return setErrorMsg("Please write your query so our advisor can help you.");
    if (!formData.consent) return setErrorMsg("Please accept the contact consent checkbox to proceed.");

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          topic: activeTopic.label,
          query: formData.query,
          source: "enquiry_modal",
          website: formData.website,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(json.error || "Unable to submit enquiry. Please try again.");
        setIsSubmitting(false);
        return;
      }
      trackEvent("form_submit", { form_name: "site_visit_modal", topic: activeTopic.label });
      setIsSubmitted(true);
      if (onSubmitted) onSubmitted();
    } catch {
      setErrorMsg("Network error submitting enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    trackEvent("whatsapp_click", { location: "enquiry_modal", topic: activeTopic.label });
    if (!isSubmitted && !formData.website && formData.fullName.trim() && validateIndianPhone(formData.phone)) {
      fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          topic: `${activeTopic.label} (WhatsApp)`,
          query: formData.query,
          source: "enquiry_modal_whatsapp",
          website: formData.website,
        }),
      }).catch(() => {});
    }
    const text = encodeURIComponent(
      `Hello Sky Work Construction!\nRequest: ${activeTopic.label}\nQuery: ${formData.query || "Please share full details"}\nName: ${formData.fullName || "Enquirer"}\nPhone: ${formData.phone || "Not provided"}`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <div className="md:col-span-7 p-5 sm:p-7 bg-sand/40 flex flex-col justify-center">
      {isSubmitted ? (
        <div className="text-center py-6 space-y-4">
          <div className="w-12 h-12 rounded-full bg-success/15 text-success flex items-center justify-center mx-auto">
            <CheckCircle className="w-7 h-7" />
          </div>
          <h4 className="font-display text-2xl font-semibold text-navy">Request Confirmed</h4>
          <p className="text-sm text-muted max-w-sm mx-auto">
            Thank you, {formData.fullName}. Our housing advisor will reach out on <strong className="text-ink">{formData.phone}</strong> regarding <strong className="text-navy">{activeTopic.label}</strong>.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <ActionButton variant="whatsapp" size="sm" onClick={handleWhatsApp} className="px-5">
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </ActionButton>
            <ActionButton variant="ghost" size="sm" onClick={() => { setIsSubmitted(false); onClose(); }} className="bg-white px-5">
              Close
            </ActionButton>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <div className="pr-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold block">Quick Callback Form</span>
            <h4 id="enquiry-modal-heading" className="font-display text-xl sm:text-2xl font-semibold text-navy mt-0.5">
              Request Call Back or Site Visit
            </h4>
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 text-xs font-semibold text-error bg-error/10 border border-error/25 px-3.5 py-2 rounded-card">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} className="hidden" aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Full Name *</label>
              <input type="text" required value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} placeholder="Enter your full name" className="w-full px-3.5 py-2 rounded-card border border-line bg-white text-sm text-ink focus:outline-none focus:border-navy" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Mobile Number (+91) *</label>
              <input type="tel" required inputMode="numeric" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98XXXXXXXX" className="w-full px-3.5 py-2 rounded-card border border-line bg-white text-sm text-ink focus:outline-none focus:border-navy" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy mb-1">What Information Do You Need? *</label>
            <select value={formData.topicId} onChange={(e) => handleTopicChange(e.target.value)} className="w-full px-3.5 py-2 rounded-card border border-line bg-white text-sm text-ink focus:outline-none focus:border-navy">
              {ENQUIRY_INFO_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Your Query / Question</label>
            <textarea
              rows={2}
              value={formData.query}
              onChange={(e) => {
                setQueryEdited(true);
                setFormData({ ...formData, query: e.target.value });
              }}
              placeholder="Write your query (e.g., duplex pricing, plot availability, weekend visit slot)..."
              className="w-full px-3.5 py-2 rounded-card border border-line bg-white text-xs sm:text-sm text-ink focus:outline-none focus:border-navy resize-none"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
            <input type="checkbox" checked={formData.consent} onChange={(e) => setFormData({ ...formData, consent: e.target.checked })} className="mt-0.5 accent-navy" />
            <span>I authorize Sky Work Construction to contact me via call or WhatsApp regarding this enquiry.</span>
          </label>

          <div className="pt-1 flex flex-col sm:flex-row gap-3">
            <ActionButton type="submit" disabled={isSubmitting} className="flex-1 px-5 text-sm">
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? "Submitting..." : "Send Enquiry"}</span>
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
