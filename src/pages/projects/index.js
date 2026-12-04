import Layout from "@/components/layout/Layout";
import PageHeroBanner from "@/components/ui/PageHeroBanner";
import SectionContainer from "@/components/ui/SectionContainer";
import { SITE_URL } from "@/components/seo/SeoHead";
import ProjectsPortfolioCatalog from "@/components/projects/ProjectsPortfolioCatalog";
import EnquirySection from "@/components/home/EnquirySection";
import { PROJECTS } from "@/data/projects";
import { PAGE_BREADCRUMBS } from "@/data/navigation";

export default function ProjectsPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sky Work Construction Residential & Plotting Projects in Bhubaneswar",
    itemListElement: PROJECTS.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: p.name,
      url: `${SITE_URL}/projects/${p.slug}`,
    })),
  };

  return (
    <Layout
      title="Residential & Plotting Projects in Bhubaneswar"
      description="Explore Sky Work Construction's 2 signature projects in Bhubaneswar: Skywork Gravity (Gohira Chak Residential Duplexes) and Skywork Nilakantha (Nilakantheswar Plotting near Infocity-2)."
      keywords="Skywork Gravity Gohira Chak, Skywork Nilakantha Nilakantheswar plotting, residential duplex Bhubaneswar, plots Bhubaneswar"
      breadcrumbs={PAGE_BREADCRUMBS.projects}
      structuredData={itemListSchema}
      transparentHeader
    >
      {({ onOpenEnquiry }) => (
        <>
          <PageHeroBanner
            currentLabel="Projects"
            eyebrow="Portfolio"
            title="Residential & Plotting Portfolio"
            description="Review full specifications, floor layouts, and plot sizes for Skywork Gravity in Gohira Chak and Skywork Nilakantha in Nilakantheswar."
          />

          <SectionContainer bg="sand" className="min-h-[60vh]">
            <ProjectsPortfolioCatalog onOpenEnquiry={onOpenEnquiry} showHeader={false} />
          </SectionContainer>

          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
