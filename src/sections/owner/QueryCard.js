import { MessageSquare, Phone, Save, Trash2 } from "lucide-react";

const STATUS_BADGES = {
  new: "bg-gold text-white",
  contacted: "bg-navy text-white",
  scheduled: "bg-success text-white",
  closed: "bg-sand-alt text-muted border border-line",
};

const SOURCE_LABELS = {
  enquiry_modal: "Popup Modal",
  enquiry_section: "Contact Form",
  project_detail: "Project Page",
  website: "Website",
};

export default function QueryCard({
  item,
  noteDraft,
  busy,
  onNoteChange,
  onStatusChange,
  onSaveNote,
  onDelete,
}) {
  const cleanDigits = String(item.phone || "").replace(/\D/g, "");
  const waPhone = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;
  const noteValue = noteDraft ?? item.ownerNotes ?? "";

  return (
    <div className="bg-white rounded-card p-5 sm:p-6 border border-line shadow-soft space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-line pb-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-pill text-[10px] font-bold uppercase tracking-wider ${
                STATUS_BADGES[item.status] || STATUS_BADGES.new
              }`}
            >
              {item.status}
            </span>
            <span className="px-2.5 py-0.5 rounded-pill bg-sand text-navy border border-line text-[10px] font-semibold">
              {SOURCE_LABELS[item.source] || item.source}
            </span>
            <span className="text-xs text-muted">
              {new Date(item.createdAt).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </span>
          </div>
          <h3 className="font-display text-xl font-semibold text-navy">{item.fullName}</h3>
          <div className="text-xs font-semibold text-gold">{item.topic}</div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={`tel:${item.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-pill border border-navy text-navy hover:bg-navy hover:text-white text-xs font-semibold transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{item.phone}</span>
          </a>
          <a
            href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
              `Hello ${item.fullName}, this is Sky Work Construction Bhubaneswar regarding your enquiry: "${item.topic}".`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-pill bg-success text-white text-xs font-semibold hover:opacity-95"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
          <select
            aria-label={`Status for ${item.fullName}`}
            value={item.status}
            disabled={busy}
            onChange={(e) => onStatusChange(item.id, e.target.value)}
            className="px-3 py-2 rounded-pill border border-line bg-sand text-xs font-semibold text-navy focus:outline-none focus:border-navy"
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="scheduled">Visit Scheduled</option>
            <option value="closed">Closed</option>
          </select>
          <button
            type="button"
            onClick={() => onDelete(item)}
            disabled={busy}
            aria-label={`Delete enquiry from ${item.fullName}`}
            className="p-2 rounded-full border border-line text-muted hover:text-error hover:border-error transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {item.query && (
        <div className="p-3.5 rounded-card bg-sand border border-line text-xs sm:text-sm text-ink leading-relaxed">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted block mb-1">
            Client Query
          </span>
          {item.query}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
        <input
          type="text"
          value={noteValue}
          onChange={(e) => onNoteChange(item.id, e.target.value)}
          placeholder="Add owner follow-up note (e.g. Sent brochure, scheduled Saturday visit)..."
          className="flex-1 px-3.5 py-2 rounded-card border border-line bg-sand/40 text-xs text-ink focus:outline-none focus:border-navy"
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => onSaveNote(item)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-card bg-navy text-white text-xs font-semibold hover:bg-navy-700 transition-colors shrink-0"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Note</span>
        </button>
      </div>
    </div>
  );
}
