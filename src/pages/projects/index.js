import { useRouter } from "next/router";
import Layout from "@/components/layout/Layout";
import PageHeroBanner from "@/components/ui/PageHeroBanner";
import SectionContainer from "@/components/ui/SectionContainer";
import { SITE_URL } from "@/components/seo/SeoHead";
import ProjectsPortfolioCatalog from "@/components/projects/ProjectsPortfolioCatalog";
import EnquirySection from "@/components/home/EnquirySection";
import { PROJECTS } from "@/data/projects";
import { PAGE_BREADCRUMBS } from "@/data/navigation";

const HERO_BY_CATEGORY = {
  residential: {
    currentLabel: "Residential",
    eyebrow: "01 · Residential Division",
    title: "Skywork Gravity — Duplex Villas",
    description:
      "16 G+1 duplex villas at Gohira Chak, 400m from NH-16 with a 30-foot paved road, clubhouse, gym, and children's play park.",
    highlights: ["Gohira Chak, NH-16", "16 G+1 Duplex Villas", "1,350 sq. ft. · 2+2 BHK"],
    backgroundImage: "/images/optimized/contemporary-duplex.webp",
  },
  plotting: {
    currentLabel: "Plotting",
    eyebrow: "02 · Plotting Division",
    title: "Skywork Nilakantha — Residential Plots",
    description:
      "18 clearly demarcated plots at Nilakantheswar near Infocity-2 with direct 30-foot government road connectivity.",
    highlights: ["Nilakantheswar · Near Infocity-2", "18 Demarcated Plots", "30'×52' & 40'×52'"],
    backgroundImage: "/images/optimized/sky-villas.webp",
  },
  all: {
    currentLabel: "Projects",
    eyebrow: "Portfolio",
    title: "Residential & Plotting Portfolio",
    description:
      "Review full specifications, floor layouts, and plot sizes for Skywork Gravity in Gohira Chak and Skywork Nilakantha in Nilakantheswar.",
    highlights: [],
    backgroundImage: "/images/optimized/page-banner-hero.webp",
  },
};

export default function ProjectsPage() {
  const router = useRouter();
  const queryCat =
    typeof router.query?.category === "string"
      ? router.query.category.toLowerCase()
      : "";
  const activeKey =
    queryCat === "residential" || queryCat === "plotting" ? queryCat : "all";
  const hero = HERO_BY_CATEGORY[activeKey];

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
      title={`${hero.title} – Bhubaneswar`}
      description="Explore Sky Work Construction's 2 signature projects in Bhubaneswar: Skywork Gravity (Gohira Chak Residential Duplexes) and Skywork Nilakantha (Nilakantheswar Plotting near Infocity-2)."
      keywords="Skywork Gravity Gohira Chak, Skywork Nilakantha Nilakantheswar plotting, residential duplex Bhubaneswar, plots Bhubaneswar"
      breadcrumbs={PAGE_BREADCRUMBS.projects}
      structuredData={itemListSchema}
      transparentHeader
    >
      {({ onOpenEnquiry }) => (
        <>
          <PageHeroBanner
            currentLabel={hero.currentLabel}
            eyebrow={hero.eyebrow}
            title={hero.title}
            description={hero.description}
            highlights={hero.highlights}
            backgroundImage={hero.backgroundImage}
          />

          <SectionContainer bg="sand" className="min-h-[60vh]">
            <ProjectsPortfolioCatalog
              onOpenEnquiry={onOpenEnquiry}
              showHeader={false}
              allowAll
              initialDivision={activeKey}
              syncUrl
            />
          </SectionContainer>

          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
