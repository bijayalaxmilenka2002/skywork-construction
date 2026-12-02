import { useState } from "react";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import ProjectCard from "@/components/ui/ProjectCard";
import EnquirySection from "@/components/home/EnquirySection";
import { PROJECTS } from "@/data/companyData";
import { ChevronRight } from "lucide-react";

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Ongoing", "Upcoming", "Completed"];

  const filteredProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.status.toLowerCase() === activeTab.toLowerCase());

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
  ];

  return (
    <Layout
      title="Residential Projects in Bhubaneswar"
      description="Explore Sky Work Construction's residential portfolio in Bhubaneswar: Cloud Elite, Skywork Gravity, Sky Greens, Sky Villas, and Sky Habitat."
      breadcrumbs={breadcrumbs}
      transparentHeader
    >
      {() => (
        <>
          <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-navy text-white">
            <div className="container-arch space-y-5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/70">
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-gold font-semibold">Projects</span>
              </nav>

              <div className="max-w-3xl space-y-3">
                <div className="eyebrow text-gold flex items-center gap-3">
                  <span className="w-7 h-[1.5px] bg-gold" />
                  <span>Portfolio</span>
                </div>
                <h1 className="font-display font-semibold text-white">
                  Residential Developments
                </h1>
                <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
                  Duplex villas, gated communities, and residential apartments across prime Bhubaneswar localities.
                </p>
              </div>
            </div>
          </section>

          <section className="section-pad bg-sand min-h-[60vh]">
            <div className="container-arch">
              <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-line">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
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

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-10">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          </section>

          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
