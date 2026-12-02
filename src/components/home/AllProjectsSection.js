import { useState } from "react";
import { PROJECTS } from "@/data/companyData";
import ProjectCard from "@/components/ui/ProjectCard";

export default function AllProjectsSection() {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Ongoing", "Upcoming", "Completed"];

  const filteredProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.status.toLowerCase() === activeTab.toLowerCase());

  return (
    <section id="all-projects" className="section-pad bg-sand">
      <div className="container-arch">
        {/* Section Header + Filter Pills */}
        <div
          data-lift-up
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-xl">
            <div className="eyebrow text-navy-700 flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>Portfolio</span>
            </div>
            <h2 className="font-display font-semibold text-navy">
              All Residential Projects
            </h2>
            <p className="text-sm sm:text-base text-muted">
              Verified residential developments across Bhubaneswar — crafted for natural light, Vastu alignment, and enduring community living.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter residential projects by status"
            className="flex flex-wrap items-center gap-2"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-pill text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-navy text-white shadow-soft"
                      : "bg-white text-ink border border-line hover:border-navy"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Col Responsive Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div key={project.slug} data-lift-up>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
