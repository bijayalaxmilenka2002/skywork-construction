import Link from "next/link";
import { Calendar, ChevronRight, Clock } from "lucide-react";

export default function BlogArticleHero({ post }) {
  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-navy text-white">
      <div className="container-arch space-y-5 max-w-4xl">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-white/70"
        >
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

        <h1 className="font-display font-semibold text-white leading-tight">{post.title}</h1>

        <p className="text-sm sm:text-lg text-white/85 leading-relaxed">{post.intro}</p>
      </div>
    </section>
  );
}
