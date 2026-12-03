import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

/**
 * Editorial Blog Card used across Homepage supporting grid, /blog index, and Related Articles.
 */
export default function BlogCard({ post, compact = false, imageHeightClass = "aspect-[16/10]" }) {
  return (
    <article className="group bg-white rounded-[14px] overflow-hidden border border-line hover:border-gold/50 shadow-soft hover:shadow-lift transition-all duration-500 ease-out lg:hover:-translate-y-1 flex flex-col h-full">
      <Link
        href={`/blog/${post.slug}`}
        className={`relative ${imageHeightClass} w-full overflow-hidden bg-navy block shrink-0`}
      >
        <img
          src={post.image}
          alt={post.alt}
          width={post.imageWidth}
          height={post.imageHeight}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-pill bg-white/95 backdrop-blur-sm border border-line text-[10px] font-bold uppercase tracking-[0.12em] text-navy shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-gold mr-1.5" />
          {post.category}
        </span>
      </Link>

      <div className={`${compact ? "p-5" : "p-6"} flex-1 flex flex-col justify-between gap-4`}>
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>{post.publishedDate}</span>
            </span>
            <span aria-hidden="true" className="text-line">
              •
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>{post.readingTime}</span>
            </span>
          </div>

          <h3
            className={`font-display font-semibold text-navy leading-snug group-hover:text-navy-700 transition-colors ${
              compact ? "text-lg sm:text-[19px]" : "text-xl sm:text-[22px]"
            }`}
          >
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>

          <p className="text-xs sm:text-sm text-muted leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        <Link
          href={`/blog/${post.slug}`}
          className="pt-3.5 border-t border-line flex items-center justify-between gap-3 text-xs font-bold text-navy group-hover:text-navy-700 transition-colors"
        >
          <span>Read More</span>
          <span className="w-8 h-8 rounded-full border border-line bg-sand text-navy group-hover:bg-gold group-hover:border-gold group-hover:text-navy flex items-center justify-center shrink-0 transition-colors">
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </article>
  );
}
