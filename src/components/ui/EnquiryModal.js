import { useEffect } from "react";
import { X } from "lucide-react";
import EnquiryModalTrustPanel from "@/sections/enquiry/EnquiryModalTrustPanel";
import EnquiryModalForm from "@/sections/enquiry/EnquiryModalForm";

export default function EnquiryModal({
  isOpen,
  onClose,
  onSubmitted,
  defaultProject = "",
}) {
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
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-sand md:bg-sand/90 hover:bg-navy hover:text-white text-navy border border-line flex items-center justify-center transition-colors shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <EnquiryModalTrustPanel />
        <EnquiryModalForm
          defaultProject={defaultProject}
          onClose={onClose}
          onSubmitted={onSubmitted}
        />
      </div>
    </div>
  );
}
