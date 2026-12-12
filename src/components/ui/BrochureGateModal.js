import { useEffect, useState } from "react";
import { X, Download, AlertCircle, CheckCircle } from "lucide-react";
import { trackEvent } from "@/utils/analytics";

/**
 * Brochure Download Gate (Name + +91 Phone):
 * Validates user contact details, logs brochure_download analytics event,
 * and opens the official PDF brochure.
 */
export default function BrochureGateModal({
  isOpen,
  onClose,
  projectName = "Skywork Gravity",
  brochureUrl = "/documents/Cloud-Elite-Brochure.pdf",
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validatePhone = (raw) => {
    const cleaned = raw.replace(/[\s\-()]/g, "");
    return /^(\+91|91)?[6-9]\d{9}$/.test(cleaned);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (honeypot) return;

    if (!name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!validatePhone(phone)) {
      setErrorMsg("Please enter a valid 10-digit mobile number (+91).");
      return;
    }

    trackEvent("brochure_download", { project: projectName });
    fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: name.trim(),
        phone: phone.trim(),
        topic: `${projectName} Brochure`,
        query: `Requested PDF brochure download for ${projectName}.`,
        source: "brochure_download",
        website: honeypot,
      }),
    }).catch(() => {});
    setUnlocked(true);
    window.open(brochureUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-gate-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-navy-900/80"
      />

      <div className="relative z-10 w-full max-w-md bg-sand rounded-card shadow-lift border border-line overflow-hidden">
        <div className="bg-navy px-6 py-4 text-white flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.14em] text-gold font-semibold">
              Official Brochure
            </div>
            <h3 id="brochure-gate-title" className="font-display text-xl font-semibold">
              {projectName} Brochure (PDF)
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-card text-white/75 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close brochure modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {unlocked ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-12 h-12 rounded-full bg-success/15 text-success flex items-center justify-center mx-auto">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h4 className="font-display text-xl font-semibold text-navy">
                Brochure Unlocked
              </h4>
              <p className="text-xs text-muted">
                Your PDF brochure has opened in a new tab. You can also download it directly below.
              </p>
              <a
                href={brochureUrl}
                download
                className="btn-gold-shine inline-flex items-center justify-center gap-2 px-6 py-3 rounded-pill text-xs font-bold"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Brochure</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <p className="text-xs text-muted leading-relaxed">
                Enter your name and mobile number to download the complete {projectName} floor plans, specifications, and location brochure.
              </p>

              {errorMsg && (
                <div className="flex items-center gap-2 text-xs font-semibold text-error bg-error/10 border border-error/25 px-3 py-2 rounded-card">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <input
                type="text"
                tabIndex={-1}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-card border border-line bg-white text-sm text-ink focus:outline-none focus:border-navy"
                />
              </div>

              <button
                type="submit"
                className="btn-gold-shine w-full py-3 rounded-pill text-sm font-bold flex items-center justify-center gap-2 shadow-soft"
              >
                <Download className="w-4 h-4" />
                <span>Download Brochure PDF</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
