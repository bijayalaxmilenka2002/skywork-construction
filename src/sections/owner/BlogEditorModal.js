import { useState } from "react";
import { Upload, X } from "lucide-react";
import { BLOG_CATEGORIES } from "@/data/blogData";
import ActionButton from "@/components/ui/ActionButton";

const PRESET_IMAGES = [
  "/images/optimized/contemporary-duplex.webp",
  "/images/optimized/sky-greens.webp",
  "/images/optimized/sky-habitat.webp",
  "/images/optimized/sky-villas.webp",
  "/images/optimized/blog-site-inspection.webp",
  "/images/optimized/blog-modern-interior.webp",
  "/images/optimized/blog-construction-stages.webp",
];

export default function BlogEditorModal({ post, onClose, onSaved }) {
  const isEditing = Boolean(post?.slug);
  const categories = BLOG_CATEGORIES.filter((c) => c.id !== "All Blogs");

  const [form, setForm] = useState({
    title: post?.title || "",
    category: post?.category || categories[0]?.id || "Home Buying",
    publishedDate: post?.publishedDate || "Updated Live",
    readingTime: post?.readingTime || "4 min read",
    featured: Boolean(post?.featured),
    image: post?.image || PRESET_IMAGES[0],
    excerpt: post?.excerpt || "",
    intro: post?.intro || "",
    sectionHeading: post?.sections?.[0]?.heading || "Key Takeaways",
    sectionBody: post?.sections?.[0]?.paragraphs?.join("\n\n") || "",
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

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
    if (!form.title.trim()) return setError("Article title is required.");
    setSaving(true);
    try {
      const payload = {
        ...(isEditing ? { originalSlug: post.slug, slug: post.slug } : {}),
        title: form.title,
        category: form.category,
        publishedDate: form.publishedDate,
        readingTime: form.readingTime,
        featured: form.featured,
        image: form.image,
        excerpt: form.excerpt || form.intro,
        intro: form.intro || form.excerpt,
        sections: [
          { heading: form.sectionHeading || "Details", paragraphs: form.sectionBody || form.intro },
          ...(isEditing && post.sections?.length > 1 ? post.sections.slice(1) : []),
        ],
      };

      const res = await fetch("/api/blog", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to save article.");
        setSaving(false);
        return;
      }
      onSaved(json.posts);
    } catch {
      setError("Network error saving article.");
      setSaving(false);
    }
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[75] flex items-center justify-center p-4">
      <div onClick={onClose} className="fixed inset-0 bg-navy-900/80" />
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-[14px] border border-line shadow-lift p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <h3 className="font-display text-xl font-semibold text-navy">
            {isEditing ? "Edit Blog Article" : "Add New Blog Article"}
          </h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-sand text-navy">
            <X className="w-4 h-4" />
          </button>
        </div>

        {error && <div className="text-xs font-semibold text-error bg-error/10 border border-error/25 px-3 py-2 rounded-card">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Article Title *</label>
            <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3.5 py-2 rounded-card border border-line bg-sand/40 text-sm" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 rounded-card border border-line bg-sand/40 text-xs">
                {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Reading Time</label>
              <input type="text" value={form.readingTime} onChange={(e) => setForm({ ...form, readingTime: e.target.value })} className="w-full px-3 py-2 rounded-card border border-line bg-sand/40 text-xs" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Publish Label</label>
              <input type="text" value={form.publishedDate} onChange={(e) => setForm({ ...form, publishedDate: e.target.value })} className="w-full px-3 py-2 rounded-card border border-line bg-sand/40 text-xs" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-navy">Cover Image URL or Upload</label>
            <div className="flex gap-2">
              <input type="text" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="flex-1 px-3 py-2 rounded-card border border-line bg-sand/40 text-xs" />
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-card border border-navy text-navy hover:bg-navy hover:text-white text-xs font-semibold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? "..." : "Upload"}</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_IMAGES.map((img) => (
                <button key={img} type="button" onClick={() => setForm({ ...form, image: img })} className={`w-12 h-8 rounded overflow-hidden border-2 ${form.image === img ? "border-gold" : "border-transparent"}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Short Excerpt</label>
            <textarea rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="w-full px-3 py-2 rounded-card border border-line bg-sand/40 text-xs" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Article Section Heading</label>
            <input type="text" value={form.sectionHeading} onChange={(e) => setForm({ ...form, sectionHeading: e.target.value })} className="w-full px-3 py-2 rounded-card border border-line bg-sand/40 text-xs" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Article Content (Separate paragraphs with blank lines)</label>
            <textarea rows={4} value={form.sectionBody} onChange={(e) => setForm({ ...form, sectionBody: e.target.value })} className="w-full px-3 py-2 rounded-card border border-line bg-sand/40 text-xs" />
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-navy font-medium cursor-pointer">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="accent-navy" />
            <span>Feature as Top Story on Blog Section</span>
          </label>

          <div className="flex justify-end gap-2.5 pt-2 border-t border-line">
            <ActionButton variant="ghost" size="sm" onClick={onClose}>Cancel</ActionButton>
            <ActionButton type="submit" size="sm" disabled={saving}>
              {saving ? "Saving..." : isEditing ? "Save Changes" : "Publish Article"}
            </ActionButton>
          </div>
        </form>
      </div>
    </div>
  );
}
