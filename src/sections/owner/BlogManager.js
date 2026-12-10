import { useState } from "react";
import { Edit2, ExternalLink, Plus, Trash2 } from "lucide-react";
import ActionButton from "@/components/ui/ActionButton";
import BlogEditorModal from "./BlogEditorModal";

export default function BlogManager({ posts, onChange }) {
  const [editorPost, setEditorPost] = useState(null);
  const [showNew, setShowNew] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const handleDelete = async (post) => {
    if (!window.confirm(`Delete blog article "${post.title}"?`)) return;
    const res = await fetch(`/api/blog?slug=${encodeURIComponent(post.slug)}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (res.ok && json.posts) {
      onChange(json.posts);
      setStatusMsg(`Deleted "${post.title}".`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-card p-5 border border-line shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-navy">Blog Articles ({posts.length})</h2>
          <p className="text-xs text-muted mt-0.5">
            Add new housing guides or edit existing articles shown across the homepage and /blog.
          </p>
        </div>
        <ActionButton size="sm" onClick={() => setShowNew(true)}>
          <Plus className="w-4 h-4" />
          <span>Add New Article</span>
        </ActionButton>
      </div>

      {statusMsg && (
        <div className="text-xs font-semibold text-success bg-success/10 border border-success/25 px-4 py-2.5 rounded-card">
          {statusMsg}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {posts.map((post) => (
          <div key={post.slug} className="bg-white rounded-card border border-line shadow-soft overflow-hidden flex flex-col">
            <div className="flex items-start gap-4 p-4 sm:p-5 flex-1">
              <img
                src={post.image}
                alt={post.title}
                className="w-24 h-20 rounded-[6px] object-cover shrink-0 bg-navy border border-line"
              />
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold">{post.category}</span>
                  {post.featured && (
                    <span className="px-2 py-0.5 rounded-pill bg-navy text-white text-[9px] font-bold uppercase">Featured</span>
                  )}
                </div>
                <h3 className="font-display text-base font-semibold text-navy leading-snug line-clamp-2">{post.title}</h3>
                <p className="text-xs text-muted line-clamp-2">{post.excerpt}</p>
              </div>
            </div>

            <div className="px-5 py-3 bg-sand/50 border-t border-line flex items-center justify-between gap-2 text-xs">
              <a
                href={`/blog/${post.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-navy hover:text-gold"
              >
                <span>View</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditorPost(post)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-pill border border-navy text-navy hover:bg-navy hover:text-white font-semibold transition-colors"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(post)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-pill border border-line text-error hover:border-error font-semibold transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {(showNew || editorPost) && (
        <BlogEditorModal
          post={editorPost}
          onClose={() => {
            setShowNew(false);
            setEditorPost(null);
          }}
          onSaved={(updatedPosts) => {
            onChange(updatedPosts);
            setStatusMsg(editorPost ? `Updated "${editorPost.title}".` : "Published new article.");
            setShowNew(false);
            setEditorPost(null);
          }}
        />
      )}
    </div>
  );
}
