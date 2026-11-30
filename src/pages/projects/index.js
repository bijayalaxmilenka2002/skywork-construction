import { useState } from "react";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import ProjectCard from "@/components/ui/ProjectCard";
import FinalCTASection from "@/components/home/FinalCTASection";
import { PROJECTS, COMPANY_INFO } from "@/data/companyData";
import { Download, ExternalLink, Filter } from "lucide-react";

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Ongoing", "Upcoming", "Completed"];

  const filteredProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.status.toLowerCase() === activeTab.toLowerCase());

  return (
    <Layout
      title="Residential Projects Portfolio"
      description="Explore Sky Work Construction's duplex communities, luxury 4 BHK homes, and modern residential apartments in Bhubaneswar."
    >
      {({ onOpenEnquiry }) => (
        <>
          {/* Header Banner */}
          <section className="relative py-24 bg-navy-900 text-white overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-300 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <span>CURATED RESIDENTIAL DEVELOPMENTS</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
                Our Residential <span className="text-brand-400">Projects.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
                Explore our duplex villas, gated communities, and premium apartments across strategic growth corridors in Bhubaneswar.
              </p>
            </div>
          </section>

          {/* Projects Listing & Filters */}
          <section className="py-20 bg-slate-50 min-h-[60vh]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Filter Tabs and Download Brochure Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between pb-10 gap-4 border-b border-slate-200">
                <div className="flex items-center space-x-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm w-full sm:w-auto overflow-x-auto">
                  <Filter className="w-4 h-4 text-slate-400 ml-2 mr-1 hidden sm:block shrink-0" />
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`text-xs font-bold px-4 py-2 rounded-lg transition-all duration-200 whitespace-nowrap ${
                        activeTab === tab
                          ? "bg-brand-600 text-white shadow-sm font-extrabold"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      {tab} {tab !== "All" && "Projects"}
                    </button>
                  ))}
                </div>

                <a
                  href={COMPANY_INFO.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl border border-slate-300 shadow-sm transition-colors"
                >
                  <Download className="w-4 h-4 text-brand-600" />
                  <span>Download Cloud Elite Brochure (PDF)</span>
                </a>
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    onOpenEnquiry={onOpenEnquiry}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <FinalCTASection onOpenEnquiry={onOpenEnquiry} />
        </>
      )}
    </Layout>
  );
}
