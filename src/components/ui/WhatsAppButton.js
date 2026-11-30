import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Sky Work Construction team! I would like more information about your residential projects in Bhubaneswar."
  );

  return (
    <a
      href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 group flex items-center"
      aria-label="Chat with Sky Work Construction on WhatsApp"
    >
      <span className="hidden md:inline-block mr-3 bg-white text-slate-800 text-xs font-semibold py-1.5 px-3 rounded-full shadow-lg border border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Chat with Sky Work
      </span>
      <div className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 transition-transform duration-300 group-hover:scale-110">
        <MessageCircle className="w-7 h-7" />
      </div>
    </a>
  );
}
