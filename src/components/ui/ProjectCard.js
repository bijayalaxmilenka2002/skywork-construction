import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

/**
 * Anti-Gravity Project Card:
 * - Desktop hover: lifts -12px, shadow deepens, image scales 1.05, gold underline arrow extends.
 * - Touch devices: subtle tap feedback only.
 * - Uses unique high-res 16:10 WebP imagery with explicit dimensions to prevent CLS.
 */
export default function ProjectCard({ project }) {
  const statusBadge = {
    Ongoing: "bg-navy text-white",
    Upcoming: "bg-gold text-navy",
    Completed: "bg-success text-white",
  };

  return (
    <article className="group bg-white rounded-card overflow-hidden border border-line shadow-soft hover:shadow-lift transition-all duration-500 ease-out lg:hover:-translate-y-3 active:-translate-y-1 flex flex-col">
      <Link
        href={`/projects/${project.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-navy block"
      >
        <img
          src={project.featuredImage}
          alt={`${project.name} – ${project.propertyType} in ${project.locality}`}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span
          className={`absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-pill shadow-soft ${
            statusBadge[project.status] || "bg-navy text-white"
          }`}
        >
          {project.status}
        </span>
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-2xl font-semibold text-navy group-hover:text-navy-700 transition-colors">
              <Link href={`/projects/${project.slug}`}>{project.name}</Link>
            </h3>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-muted">
            <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>{project.locality}</span>
          </div>

          <div className="pt-3 mt-3 border-t border-line grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="block text-[11px] text-muted uppercase tracking-wider">
                Configuration
              </span>
              <span className="font-semibold text-ink">{project.bhkRange}</span>
            </div>
            <div>
              <span className="block text-[11px] text-muted uppercase tracking-wider">
                Starting Price
              </span>
              <span className="font-semibold text-ink">{project.startingPrice}</span>
            </div>
          </div>

          <div className="text-[11px] text-muted pt-1">
            RERA: <span className="font-medium text-ink">{project.reraNumber}</span>
          </div>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center justify-between pt-3 border-t border-line text-sm font-semibold text-navy"
        >
          <span className="relative pb-0.5">
            View project
            <span className="block h-[1.5px] bg-gold w-0 group-hover:w-full transition-all duration-300" />
          </span>
          <ArrowRight className="w-4 h-4 text-gold transition-transform duration-300 group-hover:translate-x-1.5" />
        </Link>
      </div>
    </article>
  );
}
