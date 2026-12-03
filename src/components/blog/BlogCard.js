import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

/**
 * Editorial Blog Card used across Homepage supporting grid, /blog index, and Related Articles.
 */
export default function BlogCard({ post, compact = false }) {
  return (
    <article className="group bg-white rounded-[12px] overflow-hidden border border-line shadow-soft hover:shadow-lift transition-all duration-500 ease-out lg:hover:-translate-y-1.5 flex flex-col h-full">
      <Link
        href={`/blog/${post.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-navy block shrink-0"
      >
        <img
          src={post.image}
          alt={post.alt}
          width={post.imageWidth}
          height={post.imageHeight}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </Link>

      <div className={`${compact ? "p-5" : "p-6"} flex-1 flex flex-col justify-between gap-4`}>
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-pill bg-sand border border-line text-[11px] font-bold uppercase tracking-wider text-gold">
              {post.category}
            </span>
          </div>

          <h3 className="font-display text-lg sm:text-xl font-semibold text-navy leading-snug group-hover:text-navy-700 transition-colors">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>

          <p className="text-xs sm:text-sm text-muted leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        <div className="pt-3 border-t border-line flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>{post.publishedDate}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>{post.readingTime}</span>
            </span>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            aria-label={`Read ${post.title}`}
            className="w-8 h-8 rounded-full border border-line bg-sand text-navy group-hover:bg-gold group-hover:border-gold group-hover:text-navy flex items-center justify-center shrink-0 transition-colors"
          >
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
