import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Building2, Bed, Maximize2, ShieldCheck } from "lucide-react";

export default function ProjectCard({ project, onOpenEnquiry }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-500 flex flex-col hover:-translate-y-1.5">
      {/* Image Container with Zoom Effect */}
      <div className="relative h-64 w-full overflow-hidden bg-slate-900">
        <Image
          src={project.featuredImage}
          alt={project.name}
          fill
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Status Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span
            className={`inline-flex items-center text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-md shadow-sm ${
              project.status === "Ongoing"
                ? "bg-brand-600/90 text-white"
                : project.status === "Upcoming"
                ? "bg-amber-500/90 text-white"
                : "bg-emerald-600/90 text-white"
            }`}
          >
            {project.statusBadge || project.status}
          </span>
        </div>

        {/* Category Pill */}
        <div className="absolute top-4 right-4 z-10">
          <span className="text-xs font-medium text-slate-100 bg-slate-900/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
            {project.category}
          </span>
        </div>

        {/* Bottom overlay title for quick scan */}
        <div className="absolute bottom-3 left-4 right-4 z-10 text-white">
          <p className="text-xs font-semibold text-brand-300 drop-shadow">
            {project.propertyType.split("+")[0]}
          </p>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
              {project.name}
            </h3>
          </div>

          <div className="flex items-center space-x-1.5 text-xs text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0" />
            <span className="line-clamp-1">{project.location}</span>
          </div>

          <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed pt-1">
            {project.overview}
          </p>
        </div>

        {/* Specifications Mini-Grid */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 text-xs text-slate-700">
          <div className="flex items-center space-x-2 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
            <Building2 className="w-3.5 h-3.5 text-brand-500 shrink-0" />
            <span className="font-medium truncate">{project.builtUpArea.split(" ")[0]} sq.ft</span>
          </div>
          <div className="flex items-center space-x-2 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
            <Bed className="w-3.5 h-3.5 text-brand-500 shrink-0" />
            <span className="font-medium truncate">{project.configuration.split("+")[0]}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex items-center space-x-3">
          <Link
            href={`/projects/${project.slug}`}
            className="flex-1 inline-flex items-center justify-center space-x-2 bg-slate-900 hover:bg-brand-600 text-white text-xs font-bold py-2.5 rounded-lg transition-colors duration-300"
          >
            <span>Explore Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {onOpenEnquiry && (
            <button
              onClick={() => onOpenEnquiry(project.name)}
              className="text-xs font-semibold px-3 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:border-brand-500 hover:text-brand-600 transition-colors"
            >
              Enquire
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
