import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/companyData";
import ProjectCard from "../ui/ProjectCard";

export default function FeaturedProjectsSection({ onOpenEnquiry }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filterTabs = ["All", "Ongoing", "Upcoming", "Completed"];

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.status.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section className="py-24 bg-white" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-600 uppercase tracking-widest px-3 py-1 rounded-md bg-brand-50 border border-brand-100">
              <span>RESIDENTIAL PORTFOLIO</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Spaces Designed for <br />
              <span className="text-brand-600">Better Living.</span>
            </h2>
            <p className="text-base text-slate-600">
              Explore our current and completed developments across prime residential corridors in Bhubaneswar.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-100/80 p-1.5 rounded-xl border border-slate-200/80">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`text-xs font-bold px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeFilter === tab
                    ? "bg-white text-slate-900 shadow-sm shadow-slate-900/10 font-extrabold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                }`}
              >
                {tab} {tab !== "All" && "Projects"}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpenEnquiry={onOpenEnquiry}
            />
          ))}
        </div>

        {/* View All Projects Footer CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center space-x-2.5 text-sm font-bold text-slate-900 hover:text-brand-600 transition-colors border-b-2 border-slate-900 hover:border-brand-600 pb-1"
          >
            <span>View All Detailed Project Specifications & Floor Plans</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
