import Link from "next/link";
import { Calendar, ChevronRight, MapPin } from "lucide-react";
import ActionButton from "@/components/ui/ActionButton";

export default function ProjectDetailHero({ project, onOpenEnquiry }) {
  return (
    <>
      <section className="relative min-h-[55vh] lg:min-h-[65vh] flex items-end bg-navy text-white overflow-hidden pt-28 pb-12 sm:pb-16">
        <div className="absolute inset-0 z-0">
          <img
            src={project.featuredImage}
            alt={`${project.name} – ${project.propertyType} in ${project.locality}`}
            width={project.imageWidth}
            height={project.imageHeight}
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/40" />
        </div>

        <div className="container-arch relative z-10 w-full space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-white/75"
          >
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/projects" className="hover:text-gold transition-colors">
              Projects
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gold font-semibold">{project.name}</span>
          </nav>

          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-pill bg-gold text-white">
                {project.status}
              </span>
              <span className="text-xs font-medium px-3 py-1 rounded-pill bg-white/15 text-white border border-white/20">
                ORERA: {project.reraNumber}
              </span>
            </div>

            <h1 className="font-display font-semibold text-white">{project.name}</h1>

            <p className="text-sm sm:text-lg text-white/85">
              {project.tagline} • {project.bhkRange}
            </p>

            <div className="flex items-start gap-2 text-xs sm:text-sm text-white/80">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>{project.location}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-line py-5">
        <div className="container-arch grid grid-cols-2 lg:grid-cols-4 gap-5 items-center">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-muted block">
              Configuration
            </span>
            <span className="text-sm font-semibold text-navy">{project.propertyType}</span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-muted block">
              Built-up Area
            </span>
            <span className="text-sm font-semibold text-navy">{project.builtUpArea}</span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-muted block">
              Starting Price
            </span>
            <span className="text-sm font-semibold text-navy">{project.startingPrice}</span>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <ActionButton
              onClick={() => onOpenEnquiry(project.name)}
              size="sm"
              className="w-full py-3"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Site Visit</span>
            </ActionButton>
          </div>
        </div>
      </section>
    </>
  );
}
