import Layout from "@/components/layout/Layout";
import EnquirySection from "@/components/home/EnquirySection";
import { SITE_URL } from "@/components/seo/SeoHead";
import { BLOG_POSTS } from "@/data/blogData";
import { COMPANY_INFO } from "@/data/company";
import { buildBlogBreadcrumbs } from "@/data/navigation";
import BlogArticleHero from "@/sections/blog/BlogArticleHero";
import BlogArticleBody from "@/sections/blog/BlogArticleBody";
import RelatedArticlesSection from "@/sections/blog/RelatedArticlesSection";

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
  const breadcrumbs = buildBlogBreadcrumbs(post.title, post.slug);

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
          <BlogArticleHero post={post} />
          <BlogArticleBody post={post} onOpenEnquiry={onOpenEnquiry} />
          <RelatedArticlesSection posts={relatedPosts} />
          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
