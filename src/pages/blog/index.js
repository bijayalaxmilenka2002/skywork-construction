import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Layout from "@/components/layout/Layout";
import PageHeroBanner from "@/components/ui/PageHeroBanner";
import SectionContainer from "@/components/ui/SectionContainer";
import BlogCard from "@/components/blog/BlogCard";
import EnquirySection from "@/components/home/EnquirySection";
import { BLOG_CATEGORIES, BLOG_POSTS, filterBlogPostsByCategory } from "@/data/blogData";
import { useLiveBlogPosts } from "@/utils/useLiveCatalog";
import { PAGE_BREADCRUMBS } from "@/data/navigation";

export default function BlogIndexPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All Blogs");
  const livePosts = useLiveBlogPosts(BLOG_POSTS);

  useEffect(() => {
    const qCat = typeof router.query?.category === "string" ? router.query.category : "";
    if (qCat && BLOG_CATEGORIES.some((c) => c.id === qCat)) {
      setActiveCategory(qCat);
    }
  }, [router.query?.category]);

  const filteredPosts = filterBlogPostsByCategory(activeCategory, livePosts);

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Sky Work Construction – Blog & Insights",
    description:
      "Home-buying guides, architectural design ideas, construction stage insights, and Bhubaneswar real estate perspectives.",
    blogPost: livePosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      articleSection: post.category,
    })),
  };

  return (
    <Layout
      title="Blog & Insights – Home Guides & Construction Tips"
      description="Explore expert insights, home-buying guides, architectural ideas, construction tips, and Bhubaneswar real estate updates from Sky Work Construction."
      keywords="Bhubaneswar home buying guide, duplex villa benefits Odisha, home construction stages, Sky Work Construction blog"
      breadcrumbs={PAGE_BREADCRUMBS.blog}
      structuredData={blogSchema}
      transparentHeader
    >
      {() => (
        <>
          <PageHeroBanner
            currentLabel="Blog"
            eyebrow="Our Blog & Insights"
            title="Insights, Ideas & Updates."
            description="Explore expert insights, home-buying guides, architectural ideas, construction tips and real estate updates to make informed decisions about your future home."
          />

          <SectionContainer bg="sand" className="min-h-[60vh]" containerClassName="space-y-10">
              {/* Filter Bar */}
              <div
                role="tablist"
                aria-label="Filter articles by category"
                className="flex flex-wrap items-center gap-2 pb-8 border-b border-line"
              >
                {BLOG_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-5 py-2 rounded-pill text-xs font-semibold transition-all duration-300 ${
                        isActive
                          ? "bg-navy text-white shadow-soft"
                          : "bg-white text-ink border border-line hover:border-navy"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {filteredPosts.length === 0 ? (
                <div className="bg-white rounded-[12px] border border-line shadow-soft p-10 text-center max-w-xl mx-auto space-y-4">
                  <h2 className="font-display text-2xl font-semibold text-navy">
                    Upcoming Articles in {activeCategory}
                  </h2>
                  <p className="text-sm text-muted">
                    No articles have been published under {activeCategory} yet. Select All Blogs to browse our launch guides.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveCategory("All Blogs")}
                    className="btn-gold-shine px-6 py-2.5 rounded-pill text-xs font-bold shadow-soft"
                  >
                    Show All Blogs
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {filteredPosts.map((post) => (
                    <BlogCard key={post.slug} post={post} />
                  ))}
                </div>
              )}
          </SectionContainer>

          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
