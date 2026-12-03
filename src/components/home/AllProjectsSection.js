import ProjectsPortfolioCatalog from "@/components/projects/ProjectsPortfolioCatalog";

export default function AllProjectsSection({ onOpenEnquiry }) {
  return (
    <section id="all-projects" className="section-pad bg-sand">
      <div className="container-arch">
        <ProjectsPortfolioCatalog onOpenEnquiry={onOpenEnquiry} showHeader />
      </div>
    </section>
  );
}
