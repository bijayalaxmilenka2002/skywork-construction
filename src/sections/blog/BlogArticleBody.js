import Link from "next/link";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import ActionButton from "@/components/ui/ActionButton";

export default function BlogArticleBody({ post, onOpenEnquiry }) {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    `Hello Sky Work Construction! I just read "${post.title}" and would like to know more about your Bhubaneswar projects.`
  )}`;

  return (
    <article className="section-pad bg-sand">
      <div className="container-arch max-w-4xl space-y-10">
        <div className="rounded-[12px] overflow-hidden border border-line bg-navy shadow-lift aspect-[16/9] sm:aspect-[16/10]">
          <img
            src={post.image}
            alt={post.alt}
            width={post.imageWidth}
            height={post.imageHeight}
            className="w-full h-full object-cover object-center"
          />
        </div>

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
              <ActionButton
                size="sm"
                onClick={() => onOpenEnquiry("Skywork Gravity")}
                className="px-5"
              >
                Book Site Visit
              </ActionButton>
              <ActionButton
                variant="whatsapp"
                size="sm"
                href={whatsappUrl}
                external
                className="gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </ActionButton>
            </div>
          </div>
        </div>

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
  );
}
