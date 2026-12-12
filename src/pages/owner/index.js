import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, BookOpen, ExternalLink, Image as ImageIcon, Inbox, LogOut } from "lucide-react";
import SeoHead from "@/components/seo/SeoHead";
import { isOwnerAuthConfigured, verifyOwnerRequest } from "@/lib/ownerAuth";
import { getBlogPosts, getEnquiries, getGalleryGroups, getStorageMode } from "@/lib/portalStore";
import OwnerLoginCard from "@/sections/owner/OwnerLoginCard";
import QueriesManager from "@/sections/owner/QueriesManager";
import BlogManager from "@/sections/owner/BlogManager";
import GalleryManager from "@/sections/owner/GalleryManager";

export async function getServerSideProps({ req }) {
  const configured = isOwnerAuthConfigured();
  const session = verifyOwnerRequest(req);
  const storageMode = await getStorageMode();

  if (!session) {
    return {
      props: {
        authenticated: false,
        configured,
        storageMode,
        initialEnquiries: [],
        initialBlogPosts: [],
        initialGalleryGroups: [],
      },
    };
  }

  const [initialEnquiries, initialBlogPosts, initialGalleryGroups] = await Promise.all([
    getEnquiries(),
    getBlogPosts(),
    getGalleryGroups(),
  ]);

  return {
    props: {
      authenticated: true,
      configured,
      storageMode,
      username: session.username || "owner",
      initialEnquiries,
      initialBlogPosts,
      initialGalleryGroups,
    },
  };
}

export default function OwnerPortalPage({
  authenticated: initialAuth,
  configured,
  storageMode,
  initialEnquiries,
  initialBlogPosts,
  initialGalleryGroups,
}) {
  const [authenticated, setAuthenticated] = useState(initialAuth);
  const [activeTab, setActiveTab] = useState("queries");
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [blogPosts, setBlogPosts] = useState(initialBlogPosts);
  const [galleryGroups, setGalleryGroups] = useState(initialGalleryGroups);

  const loadProtectedData = useCallback(async () => {
    const [enqRes, blogRes, galRes] = await Promise.all([
      fetch("/api/owner/enquiries", { cache: "no-store" }),
      fetch("/api/blog", { cache: "no-store" }),
      fetch("/api/gallery", { cache: "no-store" }),
    ]);
    if (enqRes.ok) {
      const data = await enqRes.json();
      setEnquiries(data.enquiries || []);
    }
    if (blogRes.ok) {
      const data = await blogRes.json();
      setBlogPosts(data.posts || []);
    }
    if (galRes.ok) {
      const data = await galRes.json();
      setGalleryGroups(data.groups || []);
    }
    setAuthenticated(true);
  }, []);

  useEffect(() => {
    if (initialAuth) {
      loadProtectedData();
    }
  }, [initialAuth, loadProtectedData]);

  const handleLogout = async () => {
    await fetch("/api/owner/logout", { method: "POST" });
    setEnquiries([]);
    setAuthenticated(false);
  };

  const newQueriesCount = enquiries.filter((e) => e.status === "new").length;
  const tabs = [
    { id: "queries", label: "Client Queries", count: enquiries.length, icon: Inbox },
    { id: "blog", label: "Blog Section", count: blogPosts.length, icon: BookOpen },
    { id: "gallery", label: "Gallery Section", count: galleryGroups.reduce((s, g) => s + g.sections.reduce((a, b) => a + b.items.length, 0), 0), icon: ImageIcon },
  ];

  return (
    <div className="min-h-screen bg-sand text-ink">
      <SeoHead
        title="Owner Portal"
        description="Protected management console for Sky Work Construction enquiries, blog articles, and gallery."
        noindex
      />

      <header className="bg-navy text-white border-b border-white/10 py-3.5 sticky top-0 z-40 shadow-soft">
        <div className="container-arch flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[8px] bg-white p-1 flex items-center justify-center shrink-0">
              <img src="/images/optimized/logo-main.webp" alt="Sky Work Logo" width={32} height={30} className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="font-display text-lg font-semibold text-white block leading-none">
                Sky Work Owner Portal
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                {authenticated ? `${newQueriesCount} New Client ${newQueriesCount === 1 ? "Query" : "Queries"}` : "Private Management Console"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <Link href="/" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-pill border border-white/25 hover:border-gold text-white hover:text-gold transition-colors">
              <span>Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            {authenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-pill bg-gold hover:bg-gold-hover text-white font-semibold transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {!authenticated ? (
        <OwnerLoginCard
          configured={configured}
          storageMode={storageMode}
          onSuccess={loadProtectedData}
        />
      ) : (
        <main className="container-arch py-8 space-y-6">
          {storageMode === "ephemeral-tmp" && (
            <div className="bg-white border border-gold/50 rounded-card p-4 flex items-start gap-3 text-xs text-navy shadow-soft">
              <AlertTriangle className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div className="space-y-1">
                <strong>Database Required to Receive Client Queries on Vercel:</strong>
                <p className="text-ink leading-relaxed">
                  Without a shared database, Vercel runs client forms and the Owner Portal in separate serverless memory containers, so visitor queries cannot be read here. Connect a free <strong>Upstash Redis</strong> database under <strong>Vercel Dashboard → Storage → Create Database → Upstash Redis</strong>, then click <strong>Redeploy</strong>.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 border-b border-line pb-4" role="tablist">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-pill text-xs sm:text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-navy text-white shadow-soft"
                      : "bg-white text-ink border border-line hover:border-navy"
                  }`}
                >
                  <Icon className="w-4 h-4 text-gold" />
                  <span>{tab.label}</span>
                  <span className={`text-[11px] px-2 py-0.5 rounded-pill ${isActive ? "bg-white/15 text-white" : "bg-sand text-muted border border-line"}`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {activeTab === "queries" && <QueriesManager enquiries={enquiries} onChange={setEnquiries} />}
          {activeTab === "blog" && <BlogManager posts={blogPosts} onChange={setBlogPosts} />}
          {activeTab === "gallery" && <GalleryManager groups={galleryGroups} onChange={setGalleryGroups} />}
        </main>
      )}
    </div>
  );
}
