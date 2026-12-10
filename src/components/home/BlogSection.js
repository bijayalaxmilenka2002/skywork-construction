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
import { BLOG_CATEGORIES, BLOG_POSTS, filterBlogPostsByCategory } from "@/data/blogData";
import { useLiveBlogPosts } from "@/utils/useLiveCatalog";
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
  const livePosts = useLiveBlogPosts(BLOG_POSTS);

  const filteredPosts = filterBlogPostsByCategory(activeCategory, livePosts);
  const heroPost = filteredPosts[0] || null;
  const secondaryPost = filteredPosts[1] || null;
  const bottomRowPosts = filteredPosts.slice(2, 5);

  return (
    <section id="blog" className="section-pad bg-sand border-t border-line overflow-hidden">
      <div className="container-arch space-y-9">
        {/* Centered Header Row (Section 01 & 03) */}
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

        {/* Working 7-Category Filter Pills */}
        <div
          data-lift-up
          role="tablist"
          aria-label="Filter blog articles by category"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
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
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-pill text-xs font-semibold transition-colors duration-200 ${
                  isActive
                    ? "bg-navy text-white shadow-soft"
                    : "bg-white text-ink border border-line hover:border-gold hover:text-navy"
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Articles Bento Layout */}
        {heroPost && (
          <div className="space-y-6">
            {/* Top Row: 1 Large Featured Architectural Card (7 Cols) + 1 Aligned Supporting Card (5 Cols) */}
            <div
              className={`grid grid-cols-1 gap-6 items-stretch ${
                secondaryPost ? "lg:grid-cols-12" : ""
              }`}
            >
              {/* Featured Article Card */}
              <article
                className={`${
                  secondaryPost ? "lg:col-span-7" : "max-w-4xl mx-auto w-full"
                } group relative rounded-[14px] overflow-hidden bg-navy text-white border border-line shadow-soft hover:shadow-lift min-h-[380px] sm:min-h-[430px] flex items-center transition-shadow duration-200`}
              >
                <img
                  src={heroPost.image}
                  alt={heroPost.alt}
                  width={heroPost.imageWidth}
                  height={heroPost.imageHeight}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-[75%_center] transition-transform duration-200 group-hover:scale-[1.03]"
                />
                {/* Directional Navy Gradient Scrim: deep readable contrast left, crisp building right */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(95deg,rgba(15,42,67,0.96)_0%,rgba(15,42,67,0.9)_42%,rgba(15,42,67,0.45)_68%,rgba(15,42,67,0.08)_100%)]"
                />

                <div className="relative z-10 p-6 sm:p-8 lg:p-10 max-w-md space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-pill bg-gold text-white text-[10px] font-bold uppercase tracking-[0.14em]">
                      {heroPost.featured ? "Featured" : heroPost.category}
                    </span>
                    {heroPost.featured && (
                      <span className="inline-flex items-center px-3 py-1 rounded-pill bg-navy text-white border border-white/25 text-[10px] font-semibold uppercase tracking-[0.12em]">
                        {heroPost.category}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-[30px] font-semibold text-white leading-[1.2]">
                    <Link
                      href={`/blog/${heroPost.slug}`}
                      className="hover:text-gold transition-colors"
                    >
                      {heroPost.title}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed line-clamp-3">
                    {heroPost.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-white/75 pt-0.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gold" />
                      <span>{heroPost.publishedDate}</span>
                    </span>
                    <span aria-hidden="true" className="text-white/30">
                      •
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      <span>{heroPost.readingTime}</span>
                    </span>
                  </div>

                  <div className="pt-2">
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

              {/* Supporting Article Card #2 (Compact Image Height to Match Featured Card Seamlessly) */}
              {secondaryPost && (
                <div className="lg:col-span-5">
                  <BlogCard post={secondaryPost} imageHeightClass="h-48 sm:h-52" />
                </div>
              )}
            </div>

            {/* Bottom Row: Equal-Height Supporting Cards */}
            {bottomRowPosts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bottomRowPosts.map((post) => (
                  <BlogCard key={post.slug} post={post} compact />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Bottom View All Blogs CTA */}
        <div className="text-center pt-1">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-pill bg-white border border-line hover:border-navy hover:bg-navy hover:text-white text-navy text-xs sm:text-sm font-semibold shadow-soft transition-colors duration-200 group"
          >
            <span>View All Blogs</span>
            <ArrowRight className="w-4 h-4 text-gold transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
