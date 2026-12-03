import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  Clock,
  Compass,
  HardHat,
  Home,
  LayoutGrid,
  MapPin,
  Sparkles,
} from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blogData";
import BlogCard from "@/components/blog/BlogCard";

const CATEGORY_ICONS = {
  "All Blogs": LayoutGrid,
  "Home Buying": Home,
  "Construction Tips": HardHat,
  "Architecture & Design": Compass,
  "Real Estate": MapPin,
  "Project Updates": Building2,
  "Vastu & Living": Sparkles,
};

export default function BlogSection() {
  const [activeCategory, setActiveCategory] = useState("All Blogs");

  const filteredPosts =
    activeCategory === "All Blogs"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const heroPost = filteredPosts[0] || null;
  const secondaryPost = filteredPosts[1] || null;
  const bottomRowPosts = filteredPosts.slice(2, 5);

  return (
    <section id="blog" className="section-pad bg-sand border-t border-line overflow-hidden">
      <div className="container-arch space-y-10">
        {/* Centered Header Row per Brief (Section 01 & 03) */}
        <div data-lift-up className="text-center max-w-2xl mx-auto space-y-3">
          <div className="eyebrow text-navy-700 inline-flex items-center justify-center gap-3">
            <span className="w-7 h-[1.5px] bg-gold" />
            <span>Our Blog &amp; Insights</span>
            <span className="w-7 h-[1.5px] bg-gold" />
          </div>
          <h2 className="font-display font-semibold text-navy">
            Insights, Ideas &amp; Updates.
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Explore expert insights, home-buying guides, architectural ideas, construction tips and real estate updates to make informed decisions about your future home.
          </p>
        </div>

        {/* Working 7-Category Filter Bar */}
        <div
          data-lift-up
          role="tablist"
          aria-label="Filter blog articles by category"
          className="flex flex-wrap items-center justify-center gap-2.5"
        >
          {BLOG_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || BookOpen;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-pill text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-navy text-white shadow-soft"
                    : "bg-white text-ink border border-line hover:border-navy hover:text-navy"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-gold" : "text-gold"}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Articles Bento Layout or Clean Empty State */}
        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-[12px] border border-line shadow-soft p-8 sm:p-10 text-center max-w-xl mx-auto space-y-4">
            <h3 className="font-display text-2xl font-semibold text-navy">
              More {activeCategory} Articles Coming Soon
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              New field notes and guides in <strong className="text-navy">{activeCategory}</strong> are being prepared by our Bhubaneswar engineering and advisory team.
            </p>
            <div className="pt-1 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveCategory("All Blogs")}
                className="btn-gold-shine px-5 py-2.5 rounded-pill text-xs font-bold shadow-soft"
              >
                View All Launch Articles
              </button>
              <Link
                href="/blog"
                className="px-5 py-2.5 rounded-pill border border-navy text-navy hover:bg-navy hover:text-white text-xs font-semibold transition-colors"
              >
                Visit Blog Hub
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Top Row: 1 Large Featured Overlay Card + 1 Supporting Card (or Single Clean Wide Card if filtered = 1) */}
            <div
              className={`grid grid-cols-1 gap-6 items-stretch ${
                secondaryPost ? "lg:grid-cols-12" : ""
              }`}
            >
              {/* Featured Article Card */}
              <article
                className={`${
                  secondaryPost ? "lg:col-span-7" : "max-w-4xl mx-auto w-full"
                } group relative rounded-[12px] overflow-hidden bg-navy text-white border border-line shadow-soft hover:shadow-lift min-h-[360px] sm:min-h-[410px] flex items-end transition-shadow duration-300`}
              >
                <img
                  src={heroPost.image}
                  alt={heroPost.alt}
                  width={heroPost.imageWidth}
                  height={heroPost.imageHeight}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/30 sm:via-navy/75 sm:to-navy/15"
                />

                <div className="relative z-10 p-6 sm:p-8 lg:p-10 max-w-xl space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-pill bg-gold text-navy text-[10px] font-bold uppercase tracking-[0.14em]">
                      {heroPost.featured ? "Featured" : heroPost.category}
                    </span>
                    {heroPost.featured && (
                      <span className="inline-flex items-center px-3 py-1 rounded-pill bg-white/15 text-white border border-white/20 text-[10px] font-semibold uppercase tracking-[0.12em]">
                        {heroPost.category}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
                    <Link href={`/blog/${heroPost.slug}`} className="hover:text-gold transition-colors">
                      {heroPost.title}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed line-clamp-3">
                    {heroPost.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-white/75">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gold" />
                      <span>{heroPost.publishedDate}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      <span>{heroPost.readingTime}</span>
                    </span>
                  </div>

                  <div className="pt-1">
                    <Link
                      href={`/blog/${heroPost.slug}`}
                      className="btn-gold-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-pill text-xs font-bold shadow-soft"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>

              {/* Supporting Article Card #2 */}
              {secondaryPost && (
                <div className="lg:col-span-5">
                  <BlogCard post={secondaryPost} />
                </div>
              )}
            </div>

            {/* Bottom Row: 3 Supporting Article Cards */}
            {bottomRowPosts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bottomRowPosts.map((post) => (
                  <BlogCard key={post.slug} post={post} compact />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Bottom View All Blogs Button */}
        <div className="text-center pt-2">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-pill bg-white border border-line hover:border-navy text-navy text-xs sm:text-sm font-semibold shadow-soft transition-all duration-300 group"
          >
            <span>View All Blogs</span>
            <ArrowRight className="w-4 h-4 text-gold transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
