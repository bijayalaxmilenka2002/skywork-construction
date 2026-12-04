import { useState } from "react";
import Layout from "@/components/layout/Layout";
import LightboxModal from "@/components/ui/LightboxModal";
import BrochureGateModal from "@/components/ui/BrochureGateModal";
import { SITE_URL } from "@/components/seo/SeoHead";
import { COMPANY_INFO } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import { buildProjectBreadcrumbs } from "@/data/navigation";
import ProjectDetailHero from "@/sections/project-detail/ProjectDetailHero";
import ProjectOverviewGallery from "@/sections/project-detail/ProjectOverviewGallery";
import ProjectSpecsAndPlans from "@/sections/project-detail/ProjectSpecsAndPlans";
import ProjectEnquirySidebar from "@/sections/project-detail/ProjectEnquirySidebar";

export async function getStaticPaths() {
  const paths = PROJECTS.map((p) => ({
    params: { slug: p.slug },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  return {
    props: {
      project,
    },
  };
}

export default function ProjectDetailPage({ project }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [brochureOpen, setBrochureOpen] = useState(false);

  const galleryImages = (project.gallery || []).map((img, idx) => ({
    image: img,
    title: `${project.name} – View ${idx + 1}`,
    project: project.name,
    category: project.category,
  }));

  const breadcrumbs = buildProjectBreadcrumbs(project.name, project.slug);

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: project.name,
    description: project.overview,
    url: `${SITE_URL}/projects/${project.slug}`,
    image: `${SITE_URL}${project.featuredImage}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: project.location,
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      addressCountry: "IN",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: project.startingPrice,
      availability:
        project.status === "Completed"
          ? "https://schema.org/InStock"
          : "https://schema.org/PreOrder",
    },
  };

  return (
    <Layout
      title={`${project.name} – ${project.propertyType} in ${project.locality}`}
      description={`${project.name} in ${project.location}. ${project.bhkRange}, ${project.builtUpArea}. ${project.overview}`}
      keywords={`${project.name}, ${project.locality}, ${project.propertyType}, Sky Work Construction Bhubaneswar`}
      ogImage={project.featuredImage}
      breadcrumbs={breadcrumbs}
      structuredData={projectSchema}
      transparentHeader
    >
      {({ onOpenEnquiry }) => (
        <>
          <ProjectDetailHero project={project} onOpenEnquiry={onOpenEnquiry} />

          <section className="section-pad bg-sand">
            <div className="container-arch">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-8 space-y-8">
                  <ProjectOverviewGallery
                    project={project}
                    galleryImages={galleryImages}
                    onSelectImage={(idx) => {
                      setActiveImageIndex(idx);
                      setLightboxOpen(true);
                    }}
                  />
                  <ProjectSpecsAndPlans project={project} />
                </div>

                <ProjectEnquirySidebar
                  project={project}
                  onOpenBrochure={() => setBrochureOpen(true)}
                />
              </div>
            </div>
          </section>

          <LightboxModal
            isOpen={lightboxOpen}
            images={galleryImages}
            currentIndex={activeImageIndex}
            onClose={() => setLightboxOpen(false)}
            onIndexChange={setActiveImageIndex}
          />

          <BrochureGateModal
            isOpen={brochureOpen}
            onClose={() => setBrochureOpen(false)}
            projectName={project.name}
            brochureUrl={project.brochureUrl || COMPANY_INFO.brochureUrl}
          />
        </>
      )}
    </Layout>
  );
}
