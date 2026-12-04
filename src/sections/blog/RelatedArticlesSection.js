import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";

export default function RelatedArticlesSection({ posts }) {
  if (!posts || posts.length === 0) return null;

  return (
    <SectionContainer
      bg="white"
      className="border-t border-line"
      containerClassName="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Continue Reading"
          title="Related Articles"
          className="space-y-2"
        />

        <Link
          href="/blog"
          className="text-xs font-semibold text-navy hover:text-navy-700 underline underline-offset-4"
        >
          View all insights
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((rel) => (
          <BlogCard key={rel.slug} post={rel} compact />
        ))}
      </div>
    </SectionContainer>
  );
}
