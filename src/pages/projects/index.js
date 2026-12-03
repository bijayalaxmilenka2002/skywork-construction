import Link from "next/link";
import Layout from "@/components/layout/Layout";
import ProjectsPortfolioCatalog from "@/components/projects/ProjectsPortfolioCatalog";
import EnquirySection from "@/components/home/EnquirySection";
import { ChevronRight } from "lucide-react";

export default function ProjectsPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
  ];

  return (
    <Layout
      title="Residential & Plotting Projects in Bhubaneswar"
      description="Explore Sky Work Construction's residential villa communities and demarcated plotting projects across Bhubaneswar."
      breadcrumbs={breadcrumbs}
      transparentHeader
    >
      {({ onOpenEnquiry }) => (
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
                  Residential &amp; Plotting Portfolio
                </h1>
                <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
                  Explore our luxury duplex developments and demarcated residential plots in prime Bhubaneswar corridors.
                </p>
              </div>
            </div>
          </section>

          <section className="section-pad bg-sand min-h-[60vh]">
            <div className="container-arch">
              <ProjectsPortfolioCatalog onOpenEnquiry={onOpenEnquiry} showHeader={false} />
            </div>
          </section>

          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
