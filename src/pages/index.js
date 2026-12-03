import Layout from "@/components/layout/Layout";
import { SITE_URL } from "@/components/seo/SeoHead";
import HeroSection from "@/components/home/HeroSection";
import TrustStripSection from "@/components/home/TrustStripSection";
import AboutSection from "@/components/home/AboutSection";
import CloudElitePinnedSection from "@/components/home/CloudElitePinnedSection";
import AllProjectsSection from "@/components/home/AllProjectsSection";
import WhySkyWorkSection from "@/components/home/WhySkyWorkSection";
import BuyingTimelineSection from "@/components/home/BuyingTimelineSection";
import ConstructionProgressSection from "@/components/home/ConstructionProgressSection";
import BlogSection from "@/components/home/BlogSection";
import GallerySection from "@/components/home/GallerySection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import EnquirySection from "@/components/home/EnquirySection";

export default function Home() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sky Work Construction",
    alternateName: "Skywork Construction Bhubaneswar",
    url: SITE_URL,
  };

  return (
    <Layout
      transparentHeader
      description="Sky Work Construction — Bhubaneswar's Trusted Housing Partner. Explore Cloud Elite 4 BHK duplexes in Janla, Skywork Gravity duplex villas in Gohira Chak, Skywork Nilakantha plots near Infocity-2, Sky Greens, Sky Villas, and Sky Habitat."
      keywords="Sky Work Construction, Bhubaneswar real estate, 4 BHK duplex Janla, Cloud Elite Bhubaneswar, Skywork Gravity Gohira Chak, Skywork Nilakantha Infocity-2 plots, duplex villas Odisha"
      structuredData={websiteSchema}
    >
      {({ onOpenEnquiry }) => (
        <>
          {/* Hero: Full-width cinematic slideshow + Left content + Floating Featured Project card */}
          <HeroSection onOpenEnquiry={onOpenEnquiry} />

          {/* Statistics Panel: 4 equal-width columns immediately below hero */}
          <TrustStripSection />

          {/* About Us: Two-column architectural intro */}
          <AboutSection />

          {/* Featured Project: Cloud Elite (shown once only) */}
          <CloudElitePinnedSection onOpenEnquiry={onOpenEnquiry} />

          {/* All Projects Portfolio */}
          <AllProjectsSection onOpenEnquiry={onOpenEnquiry} />

          {/* Why Sky Work */}
          <WhySkyWorkSection />

          {/* How Buying Works (5-step horizontal timeline) */}
          <BuyingTimelineSection />

          {/* Construction Progress */}
          <ConstructionProgressSection />

          {/* Blogs & Insights */}
          <BlogSection />

          {/* Architectural Gallery */}
          <GallerySection />

          {/* Testimonials */}
          <TestimonialsSection />

          {/* Enquiry Section */}
          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
