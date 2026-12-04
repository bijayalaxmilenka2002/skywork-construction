import { useState } from "react";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import LightboxModal from "@/components/ui/LightboxModal";
import BrochureGateModal from "@/components/ui/BrochureGateModal";
import { SITE_URL } from "@/components/seo/SeoHead";
import { PROJECTS, COMPANY_INFO } from "@/data/companyData";
import { trackEvent } from "@/utils/analytics";
import {
  MapPin,
  Calendar,
  Download,
  CheckCircle2,
  Maximize2,
  MessageSquare,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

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
  const [activeFloorPlan, setActiveFloorPlan] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [brochureOpen, setBrochureOpen] = useState(false);

  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    consent: true,
    website: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const galleryImages = (project.gallery || []).map((img, idx) => ({
    image: img,
    title: `${project.name} – View ${idx + 1}`,
    project: project.name,
    category: project.category,
  }));

  const validatePhone = (raw) => {
    const cleaned = raw.replace(/[\s\-()]/g, "");
    return /^(\+91|91)?[6-9]\d{9}$/.test(cleaned);
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (formState.website) return;

    if (!formState.name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!validatePhone(formState.phone)) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number (+91).");
      return;
    }
    if (!formState.consent) {
      setErrorMsg("Please accept contact consent.");
      return;
    }

    trackEvent("form_submit", {
      form_name: "project_detail_enquiry",
      project: project.name,
    });
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    trackEvent("whatsapp_click", {
      location: "project_detail",
      project: project.name,
    });
    const text = encodeURIComponent(
      `Hello Sky Work Construction! I would like to book a site visit for ${
        project.name
      }.\nName: ${formState.name || "Enquirer"}\nPhone: ${
        formState.phone || "Not provided"
      }`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${text}`, "_blank");
  };

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: project.name, href: `/projects/${project.slug}` },
  ];

  // JSON-LD: Residence + Offer markup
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
          {/* Project Hero */}
          <section className="relative min-h-[55vh] lg:min-h-[65vh] flex items-end bg-navy text-white overflow-hidden pt-28 pb-12 sm:pb-16">
            <div className="absolute inset-0 z-0">
              <img
                src={project.featuredImage}
                alt={`${project.name} – ${project.propertyType} in ${project.locality}`}
                width={project.imageWidth}
                height={project.imageHeight}
                className="w-full h-full object-cover object-center opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/40" />
            </div>

            <div className="container-arch relative z-10 w-full space-y-5">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-white/75">
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link href="/projects" className="hover:text-gold transition-colors">
                  Projects
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-gold font-semibold">{project.name}</span>
              </nav>

              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-pill bg-gold text-white">
                    {project.status}
                  </span>
                  <span className="text-xs font-medium px-3 py-1 rounded-pill bg-white/15 text-white border border-white/20">
                    ORERA: {project.reraNumber}
                  </span>
                </div>

                <h1 className="font-display font-semibold text-white">
                  {project.name}
                </h1>

                <p className="text-sm sm:text-lg text-white/85">
                  {project.tagline} • {project.bhkRange}
                </p>

                <div className="flex items-start gap-2 text-xs sm:text-sm text-white/80">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{project.location}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Key Info Bar */}
          <section className="bg-white border-b border-line py-5">
            <div className="container-arch grid grid-cols-2 lg:grid-cols-4 gap-5 items-center">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-muted block">
                  Configuration
                </span>
                <span className="text-sm font-semibold text-navy">
                  {project.propertyType}
                </span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-muted block">
                  Built-up Area
                </span>
                <span className="text-sm font-semibold text-navy">
                  {project.builtUpArea}
                </span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-muted block">
                  Starting Price
                </span>
                <span className="text-sm font-semibold text-navy">
                  {project.startingPrice}
                </span>
              </div>
              <div className="col-span-2 lg:col-span-1">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(project.name)}
                  className="btn-gold-shine w-full py-3 px-4 rounded-pill text-xs font-bold flex items-center justify-center gap-2 shadow-soft"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Site Visit</span>
                </button>
              </div>
            </div>
          </section>

          {/* Body Content */}
          <section className="section-pad bg-sand">
            <div className="container-arch">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left 8 Columns */}
                <div className="lg:col-span-8 space-y-8">
                  {/* Overview */}
                  <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-4">
                    <h2 className="font-display text-2xl font-semibold text-navy">
                      Project Overview
                    </h2>
                    <p className="text-sm sm:text-base text-ink leading-relaxed">
                      {project.overview}
                    </p>

                    <div className="pt-4 border-t border-line">
                      <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-muted mb-3">
                        Key Highlights
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-sm text-ink">
                            <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-1" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Gallery */}
                  <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-5">
                    <h2 className="font-display text-2xl font-semibold text-navy">
                      Gallery & Elevations
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {galleryImages.map((item, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            setActiveImageIndex(idx);
                            setLightboxOpen(true);
                          }}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveImageIndex(idx);
                              setLightboxOpen(true);
                            }
                          }}
                          className={`group relative rounded-card overflow-hidden cursor-pointer bg-navy border border-line ${
                            project.division === "Plotting" ? "aspect-[3/4]" : "aspect-[16/10]"
                          }`}
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ${
                              project.division === "Plotting"
                                ? "object-contain bg-[#182717]"
                                : "object-cover"
                            }`}
                          />
                          <span className="absolute bottom-2.5 right-2.5 p-2 rounded-full bg-navy/80 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Floor Plans */}
                  {project.floorPlans && project.floorPlans.length > 0 && (
                    <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <h2 className="font-display text-2xl font-semibold text-navy">
                          Floor Plans
                        </h2>
                        <div className="flex flex-wrap gap-1.5">
                          {project.floorPlans.map((_, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveFloorPlan(idx)}
                              className={`px-4 py-1.5 rounded-pill text-xs font-semibold transition-colors ${
                                activeFloorPlan === idx
                                  ? "bg-navy text-white"
                                  : "bg-sand text-ink border border-line hover:border-navy"
                              }`}
                            >
                              Level {idx + 1}
                            </button>
                          ))}
                        </div>
                      </div>

                      {project.floorPlans[activeFloorPlan] && (
                        <div className="space-y-4">
                          <h3 className="font-display text-lg font-semibold text-navy">
                            {project.floorPlans[activeFloorPlan].title}
                          </h3>
                          {project.floorPlans[activeFloorPlan].image && (
                            <div className="rounded-card overflow-hidden border border-line bg-white p-2">
                              <img
                                src={project.floorPlans[activeFloorPlan].image}
                                alt={project.floorPlans[activeFloorPlan].title}
                                loading="lazy"
                                className="w-full max-h-96 object-contain mx-auto"
                              />
                            </div>
                          )}
                          <p className="text-sm text-muted leading-relaxed">
                            {project.floorPlans[activeFloorPlan].description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.floorPlans[activeFloorPlan].specs.map((sp, i) => (
                              <span
                                key={i}
                                className="text-xs font-medium bg-sand text-navy border border-line px-3 py-1 rounded-pill"
                              >
                                {sp}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Amenities */}
                  {project.amenities && (
                    <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-4">
                      <h2 className="font-display text-2xl font-semibold text-navy">
                        Amenities
                      </h2>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {project.amenities.map((a, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 p-3 rounded-card bg-sand border border-line text-xs sm:text-sm font-medium text-ink"
                          >
                            <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                            <span>{a.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Specifications */}
                  {project.specs && (
                    <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-4">
                      <h2 className="font-display text-2xl font-semibold text-navy">
                        Specifications
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {Object.entries(project.specs).map(([k, v]) => (
                          <div
                            key={k}
                            className="p-4 rounded-card bg-sand border border-line space-y-1"
                          >
                            <span className="text-[11px] font-bold uppercase tracking-wider text-navy-700">
                              {k.replace(/([A-Z])/g, " $1")}
                            </span>
                            <p className="text-xs text-muted leading-relaxed">{v}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Location Table */}
                  {project.locationAdvantages && (
                    <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-4">
                      <h2 className="font-display text-2xl font-semibold text-navy">
                        Nearby Landmarks
                      </h2>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[420px] text-left text-xs sm:text-sm">
                          <thead className="bg-sand border-y border-line text-navy uppercase text-[11px] font-bold">
                            <tr>
                              <th className="py-3 px-3">Landmark</th>
                              <th className="py-3 px-3">Distance</th>
                              <th className="py-3 px-3">Travel Time</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-line">
                            {project.locationAdvantages.map((item, idx) => (
                              <tr key={idx}>
                                <td className="py-3 px-3 font-medium text-ink">{item.place}</td>
                                <td className="py-3 px-3 font-bold text-navy">{item.distance}</td>
                                <td className="py-3 px-3 text-muted">{item.time}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right 4 Columns: Sticky Enquiry Card */}
                <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                  <div className="bg-white p-6 rounded-card border border-line shadow-soft space-y-5">
                    <div className="border-b border-line pb-4">
                      <div className="eyebrow text-navy-700 text-[11px]">Enquire Now</div>
                      <h3 className="font-display text-xl font-semibold text-navy mt-1">
                        Book Visit — {project.name}
                      </h3>
                    </div>

                    {submitted ? (
                      <div className="text-center py-4 space-y-3">
                        <CheckCircle2 className="w-10 h-10 text-success mx-auto" />
                        <h4 className="font-display text-lg font-semibold text-navy">
                          Request Confirmed
                        </h4>
                        <p className="text-xs text-muted">
                          Our advisor will contact you on {formState.phone}.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleEnquirySubmit} className="space-y-3.5" noValidate>
                        {errorMsg && (
                          <div className="flex items-center gap-2 text-xs font-semibold text-error bg-error/10 border border-error/25 px-3 py-2 rounded-card">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{errorMsg}</span>
                          </div>
                        )}

                        <input
                          type="text"
                          tabIndex={-1}
                          value={formState.website}
                          onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                          className="hidden"
                          aria-hidden="true"
                        />

                        <div>
                          <label className="block text-xs font-semibold text-navy mb-1">
                            Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            placeholder="Your full name"
                            className="w-full px-3.5 py-2.5 rounded-card border border-line bg-sand/50 text-xs focus:outline-none focus:border-navy"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-navy mb-1">
                            Phone (+91) *
                          </label>
                          <input
                            type="tel"
                            required
                            inputMode="numeric"
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                            placeholder="+91 98XXXXXXXX"
                            className="w-full px-3.5 py-2.5 rounded-card border border-line bg-sand/50 text-xs focus:outline-none focus:border-navy"
                          />
                        </div>

                        <label className="flex items-start gap-2 text-[11px] text-muted cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formState.consent}
                            onChange={(e) =>
                              setFormState({ ...formState, consent: e.target.checked })
                            }
                            className="mt-0.5 accent-navy"
                          />
                          <span>I agree to receive project updates via call/WhatsApp.</span>
                        </label>

                        <button
                          type="submit"
                          className="btn-gold-shine w-full py-3 rounded-pill text-xs font-bold flex items-center justify-center gap-2"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>Book Site Visit</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleWhatsApp}
                          className="w-full bg-success text-white font-semibold py-2.5 rounded-pill text-xs flex items-center justify-center gap-2 hover:opacity-95"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>WhatsApp</span>
                        </button>
                      </form>
                    )}

                    {project.brochureUrl && (
                      <button
                        type="button"
                        onClick={() => setBrochureOpen(true)}
                        className="w-full inline-flex items-center justify-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white font-semibold py-2.5 px-4 rounded-pill text-xs transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download Brochure PDF</span>
                      </button>
                    )}
                  </div>
                </aside>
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
