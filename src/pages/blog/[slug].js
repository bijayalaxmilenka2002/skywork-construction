import Link from "next/link";
import Layout from "@/components/layout/Layout";
import BlogCard from "@/components/blog/BlogCard";
import EnquirySection from "@/components/home/EnquirySection";
import { SITE_URL } from "@/components/seo/SeoHead";
import { BLOG_POSTS } from "@/data/blogData";
import { COMPANY_INFO } from "@/data/companyData";
import { ArrowLeft, Calendar, ChevronRight, Clock, MessageSquare } from "lucide-react";

export async function getStaticPaths() {
  const paths = BLOG_POSTS.map((post) => ({
    params: { slug: post.slug },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== params.slug).slice(0, 3);
  return {
    props: {
      post,
      relatedPosts,
    },
  };
}

export default function BlogArticlePage({ post, relatedPosts }) {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: post.title, href: `/blog/${post.slug}` },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: [`${SITE_URL}${post.image}`],
    articleSection: post.category,
    author: {
      "@type": "Organization",
      name: COMPANY_INFO.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: COMPANY_INFO.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/optimized/logo-main.webp`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
  };

  return (
    <Layout
      title={post.title}
      description={post.excerpt}
      keywords={post.keywords}
      ogImage={post.image}
      ogType="article"
      breadcrumbs={breadcrumbs}
      structuredData={articleSchema}
      transparentHeader
    >
      {({ onOpenEnquiry }) => (
        <>
          {/* Editorial Navy Header */}
          <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-navy text-white">
            <div className="container-arch space-y-5 max-w-4xl">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-white/70">
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link href="/blog" className="hover:text-gold transition-colors">
                  Blog
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-gold font-semibold line-clamp-1">{post.category}</span>
              </nav>

              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1 rounded-pill bg-gold text-white text-[11px] font-bold uppercase tracking-wider">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-white/75">
                  <Calendar className="w-3.5 h-3.5 text-gold" />
                  <span>{post.publishedDate}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-white/75">
                  <Clock className="w-3.5 h-3.5 text-gold" />
                  <span>{post.readingTime}</span>
                </span>
              </div>

              <h1 className="font-display font-semibold text-white leading-tight">
                {post.title}
              </h1>

              <p className="text-sm sm:text-lg text-white/85 leading-relaxed">
                {post.intro}
              </p>
            </div>
          </section>

          {/* Article Body + Supporting Imagery */}
          <article className="section-pad bg-sand">
            <div className="container-arch max-w-4xl space-y-10">
              {/* Hero Landscape Image */}
              <div className="rounded-[12px] overflow-hidden border border-line bg-navy shadow-lift aspect-[16/9] sm:aspect-[16/10]">
                <img
                  src={post.image}
                  alt={post.alt}
                  width={post.imageWidth}
                  height={post.imageHeight}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Structured Subheadings */}
              <div className="bg-white rounded-[12px] border border-line shadow-soft p-6 sm:p-10 space-y-8">
                {post.sections.map((section, idx) => (
                  <div key={section.heading} className="space-y-3">
                    <h2 className="font-display text-xl sm:text-2xl font-semibold text-navy">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((para) => (
                      <p key={para} className="text-sm sm:text-base text-ink leading-relaxed">
                        {para}
                      </p>
                    ))}

                    {/* Insert supporting project image cleanly after Section 2 */}
                    {idx === 1 && post.supportingImage && (
                      <figure className="pt-4 space-y-2.5">
                        <div className="rounded-card overflow-hidden border border-line bg-navy aspect-[16/10]">
                          <img
                            src={post.supportingImage}
                            alt={post.supportingAlt || post.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                        {post.supportingCaption && (
                          <figcaption className="text-xs text-muted italic">
                            {post.supportingCaption}
                          </figcaption>
                        )}
                      </figure>
                    )}
                  </div>
                ))}

                {/* Bottom Action & Enquiry Banner */}
                <div className="pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-sand/70 p-5 sm:p-6 rounded-card">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold block">
                      Planning Your Home in Bhubaneswar?
                    </span>
                    <p className="font-display text-lg sm:text-xl font-semibold text-navy">
                      Schedule a guided site visit with our engineering team.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry("Skywork Gravity")}
                      className="btn-gold-shine px-5 py-2.5 rounded-pill text-xs font-bold shadow-soft"
                    >
                      Book Site Visit
                    </button>
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
                        `Hello Sky Work Construction! I just read "${post.title}" and would like to know more about your Bhubaneswar projects.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-pill bg-success text-white text-xs font-semibold hover:opacity-95"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Back to Blogs Link */}
              <div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-navy-700 group"
                >
                  <ArrowLeft className="w-4 h-4 text-gold transition-transform duration-300 group-hover:-translate-x-1" />
                  <span>Back to Blogs</span>
                </Link>
              </div>
            </div>
          </article>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <section className="section-pad bg-white border-t border-line">
              <div className="container-arch space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-2">
                    <div className="eyebrow text-navy-700 flex items-center gap-3">
                      <span className="w-7 h-[1.5px] bg-gold" />
                      <span>Continue Reading</span>
                    </div>
                    <h2 className="font-display font-semibold text-navy">
                      Related Articles
                    </h2>
                  </div>

                  <Link
                    href="/blog"
                    className="text-xs font-semibold text-navy hover:text-navy-700 underline underline-offset-4"
                  >
                    View all insights
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedPosts.map((rel) => (
                    <BlogCard key={rel.slug} post={rel} compact />
                  ))}
                </div>
              </div>
            </section>
          )}

          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
