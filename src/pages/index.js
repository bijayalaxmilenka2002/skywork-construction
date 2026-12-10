import Layout from "@/components/layout/Layout";
import { SITE_URL } from "@/components/seo/SeoHead";
import HeroSection from "@/components/home/HeroSection";
import TrustStripSection from "@/components/home/TrustStripSection";
import AboutSection from "@/components/home/AboutSection";
import FeaturedProjectSection from "@/components/home/FeaturedProjectSection";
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
      description="Sky Work Construction — Bhubaneswar's Trusted Housing Partner. Explore Skywork Gravity duplex villas in Gohira Chak and Skywork Nilakantha residential plots in Nilakantheswar near Infocity-2."
      keywords="Sky Work Construction, Bhubaneswar real estate, Skywork Gravity Gohira Chak, Skywork Nilakantha Nilakantheswar plotting, duplex villas Bhubaneswar, residential plots Infocity-2 Odisha"
      structuredData={websiteSchema}
    >
      {({ onOpenEnquiry }) => (
        <>
          {/* Hero: Full-width cinematic slideshow + Lower-left Headline + Floating Featured Project card */}
          <HeroSection />

          {/* Statistics Panel: 4 equal-width columns immediately below hero */}
          <TrustStripSection />

          {/* About Us: Two-column architectural intro */}
          <AboutSection />

          {/* Featured Residential Project: Skywork Gravity */}
          <FeaturedProjectSection onOpenEnquiry={onOpenEnquiry} />

          {/* Portfolio (Only 2 Projects: Residential & Plotting) */}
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
          <GallerySection onOpenEnquiry={onOpenEnquiry} />

          {/* Testimonials */}
          <TestimonialsSection />

          {/* Enquiry Section */}
          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
