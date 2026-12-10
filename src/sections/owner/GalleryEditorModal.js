import { useState } from "react";
import { Upload, X } from "lucide-react";
import ActionButton from "@/components/ui/ActionButton";

const PRESET_GALLERY_IMAGES = [
  "/images/optimized/contemporary-duplex.webp",
  "/images/optimized/sky-greens.webp",
  "/images/optimized/sky-habitat.webp",
  "/images/optimized/sky-villas.webp",
  "/images/optimized/villa-side-elevation.webp",
  "/images/optimized/community-playground.webp",
  "/images/optimized/skywork-gravity-community.webp",
  "/images/optimized/skywork-gravity-exterior.webp",
  "/images/optimized/skywork-nilakantha.webp",
];

export default function GalleryEditorModal({ groups, initialItem, defaultProjectSlug, onClose, onSaved }) {
  const isEditing = Boolean(initialItem?.id);
  const startGroupSlug = initialItem?.projectSlug || defaultProjectSlug || groups[0]?.slug || "skywork-gravity";
  const startGroup = groups.find((g) => g.slug === startGroupSlug) || groups[0];
  const startSection =
    startGroup?.sections?.find((s) => s.title === initialItem?.section)?.id ||
    startGroup?.sections?.[0]?.id ||
    "";

  const [form, setForm] = useState({
    projectSlug: startGroupSlug,
    sectionId: startSection,
    title: initialItem?.title || "",
    image: initialItem?.image || PRESET_GALLERY_IMAGES[0],
    desc: initialItem?.desc || "",
    isPlan: Boolean(initialItem?.isPlan),
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const activeGroup = groups.find((g) => g.slug === form.projectSlug) || groups[0];

  const handleProjectChange = (slug) => {
    const grp = groups.find((g) => g.slug === slug);
    setForm((prev) => ({
      ...prev,
      projectSlug: slug,
      sectionId: grp?.sections?.[0]?.id || "",
    }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch("/api/owner/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dataUrl: reader.result }),
        });
        const json = await res.json();
        if (!res.ok) setError(json.error || "Upload failed.");
        else setForm((prev) => ({ ...prev, image: json.url }));
      } catch {
        setError("Image upload failed.");
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim() || !form.image.trim()) {
      return setError("Title and image URL are required.");
    }
    setSaving(true);
    try {
      const payload = isEditing ? { ...form, id: initialItem.id } : form;
      const res = await fetch("/api/gallery", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to save gallery item.");
        setSaving(false);
        return;
      }
      onSaved(json.groups);
    } catch {
      setError("Network error saving gallery item.");
      setSaving(false);
    }
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[75] flex items-center justify-center p-4">
      <div onClick={onClose} className="fixed inset-0 bg-navy-900/80" />
      <div className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-[14px] border border-line shadow-lift p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <h3 className="font-display text-xl font-semibold text-navy">
            {isEditing ? "Edit Gallery Asset" : "Add Gallery Photo or Layout"}
          </h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-sand text-navy">
            <X className="w-4 h-4" />
          </button>
        </div>

        {error && <div className="text-xs font-semibold text-error bg-error/10 border border-error/25 px-3 py-2 rounded-card">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Project *</label>
              <select value={form.projectSlug} onChange={(e) => handleProjectChange(e.target.value)} className="w-full px-3 py-2 rounded-card border border-line bg-sand/40 text-xs">
                {groups.map((g) => <option key={g.slug} value={g.slug}>{g.number} · {g.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Section *</label>
              <select value={form.sectionId} onChange={(e) => setForm({ ...form, sectionId: e.target.value })} className="w-full px-3 py-2 rounded-card border border-line bg-sand/40 text-xs">
                {(activeGroup?.sections || []).map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Image / Layout Title *</label>
            <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g., Clubhouse Evening Facade" className="w-full px-3.5 py-2 rounded-card border border-line bg-sand/40 text-sm" />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-navy">Image URL or Upload *</label>
            <div className="flex gap-2">
              <input type="text" required value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="flex-1 px-3 py-2 rounded-card border border-line bg-sand/40 text-xs" />
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-card border border-navy text-navy hover:bg-navy hover:text-white text-xs font-semibold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? "..." : "Upload"}</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_GALLERY_IMAGES.map((img) => (
                <button key={img} type="button" onClick={() => setForm({ ...form, image: img })} className={`w-12 h-8 rounded overflow-hidden border-2 ${form.image === img ? "border-gold" : "border-transparent"}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Caption / Description</label>
            <textarea rows={2} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} className="w-full px-3 py-2 rounded-card border border-line bg-sand/40 text-xs" />
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-navy font-medium cursor-pointer">
            <input type="checkbox" checked={form.isPlan} onChange={(e) => setForm({ ...form, isPlan: e.target.checked })} className="accent-navy" />
            <span>Render uncropped as Architectural Floor Plan / Blueprint</span>
          </label>

          <div className="flex justify-end gap-2.5 pt-2 border-t border-line">
            <ActionButton variant="ghost" size="sm" onClick={onClose}>Cancel</ActionButton>
            <ActionButton type="submit" size="sm" disabled={saving}>
              {saving ? "Saving..." : isEditing ? "Save Changes" : "Add to Gallery"}
            </ActionButton>
          </div>
        </form>
      </div>
    </div>
  );
}
