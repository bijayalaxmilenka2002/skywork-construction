import { useState } from "react";
import { Edit2, ExternalLink, Plus, Trash2 } from "lucide-react";
import ActionButton from "@/components/ui/ActionButton";
import GalleryEditorModal from "./GalleryEditorModal";

export default function GalleryManager({ groups, onChange }) {
  const [activeSlug, setActiveSlug] = useState(groups[0]?.slug || "skywork-gravity");
  const [editingItem, setEditingItem] = useState(null);
  const [showNew, setShowNew] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const activeGroup = groups.find((g) => g.slug === activeSlug) || groups[0];

  const handleDelete = async (item) => {
    if (!window.confirm(`Remove "${item.title}" from ${item.project}?`)) return;
    const res = await fetch(`/api/gallery?id=${encodeURIComponent(item.id)}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (res.ok && json.groups) {
      onChange(json.groups);
      setStatusMsg(`Removed "${item.title}".`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-card p-5 border border-line shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-navy">Gallery Manager</h2>
          <p className="text-xs text-muted mt-0.5">
            Add or edit architectural photos, floor plans, and blueprints per project and section.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="/gallery"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-pill border border-line text-xs font-semibold text-navy hover:border-navy"
          >
            <span>Open Gallery</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <ActionButton size="sm" onClick={() => setShowNew(true)}>
            <Plus className="w-4 h-4" />
            <span>Add Photo / Plan</span>
          </ActionButton>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {groups.map((grp) => {
          const count = grp.sections.reduce((acc, s) => acc + s.items.length, 0);
          return (
            <button
              key={grp.slug}
              type="button"
              onClick={() => setActiveSlug(grp.slug)}
              className={`px-4 py-2 rounded-pill text-xs font-semibold transition-colors ${
                activeSlug === grp.slug
                  ? "bg-navy text-white shadow-soft"
                  : "bg-white text-ink border border-line hover:border-navy"
              }`}
            >
              {grp.number} · {grp.name} ({count})
            </button>
          );
        })}
      </div>

      {statusMsg && (
        <div className="text-xs font-semibold text-success bg-success/10 border border-success/25 px-4 py-2.5 rounded-card">
          {statusMsg}
        </div>
      )}

      {activeGroup && (
        <div className="space-y-6">
          {activeGroup.sections.map((sec) => (
            <div key={sec.id} className="bg-white rounded-card p-5 border border-line shadow-soft space-y-4">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy">{sec.title}</h3>
                  <p className="text-xs text-muted">{sec.subtitle}</p>
                </div>
                <span className="text-xs font-semibold text-navy bg-sand px-3 py-1 rounded-pill border border-line">
                  {sec.items.length} Items
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {sec.items.map((item) => (
                  <div key={item.id} className="rounded-card border border-line overflow-hidden bg-sand/30 flex flex-col">
                    <div
                      className="aspect-[16/10] w-full overflow-hidden bg-navy"
                      style={item.isPlan ? { backgroundColor: item.planBg || "#F7F5F0" } : undefined}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className={`w-full h-full ${item.isPlan ? "object-contain p-2" : "object-cover"}`}
                      />
                    </div>
                    <div className="p-3.5 space-y-1 flex-1 bg-white">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                        {item.isPlan ? "Blueprint / Plan" : "Photo"}
                      </span>
                      <h4 className="font-display text-sm font-semibold text-navy leading-snug">{item.title}</h4>
                    </div>
                    <div className="px-3.5 py-2.5 bg-sand/60 border-t border-line flex items-center justify-end gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setEditingItem(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-pill border border-navy text-navy hover:bg-navy hover:text-white font-semibold"
                      >
                        <Edit2 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-pill border border-line text-error hover:border-error font-semibold"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {(showNew || editingItem) && (
        <GalleryEditorModal
          groups={groups}
          initialItem={editingItem}
          defaultProjectSlug={activeSlug}
          onClose={() => {
            setShowNew(false);
            setEditingItem(null);
          }}
          onSaved={(updatedGroups) => {
            onChange(updatedGroups);
            setStatusMsg(editingItem ? `Updated "${editingItem.title}".` : "Added new asset to gallery.");
            setShowNew(false);
            setEditingItem(null);
          }}
        />
      )}
    </div>
  );
}
