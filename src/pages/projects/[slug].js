import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import LightboxModal from "@/components/ui/LightboxModal";
import { PROJECTS, COMPANY_INFO } from "@/data/companyData";
import {
  MapPin,
  Building2,
  Calendar,
  Download,
  Share2,
  CheckCircle2,
  ShieldCheck,
  Maximize2,
  ArrowRight,
  Car,
  Trees,
  Compass,
  Phone,
  Send,
  MessageSquare
} from "lucide-react";

export async function getStaticPaths() {
  const paths = PROJECTS.map((p) => ({
    params: { slug: p.slug }
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  return {
    props: {
      project
    }
  };
}

export default function ProjectDetailPage({ project }) {
  const [activeFloorPlan, setActiveFloorPlan] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Form state
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const galleryImages = (project.gallery || []).map((img, idx) => ({
    image: img,
    title: `${project.name} - View ${idx + 1}`,
    project: project.name,
    category: "Architecture"
  }));

  const handleOpenLightbox = (index) => {
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Sky Work Construction! I would like to book a site visit for ${project.name}.\nName: ${formState.name || "Enquirer"}\nPhone: ${formState.phone || "Not provided"}\nPreferred Date: ${formState.date || "Any day"}`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <Layout
      title={`${project.name} - ${project.category}`}
      description={project.overview}
      ogImage={project.featuredImage}
    >
      {({ onOpenEnquiry }) => (
        <>
          {/* Project Hero Banner */}
          <section className="relative min-h-[60vh] lg:min-h-[70vh] flex items-end bg-slate-950 text-white overflow-hidden pb-16 pt-32">
            <div className="absolute inset-0 z-0">
              <Image
                src={project.featuredImage}
                alt={project.name}
                fill
                priority
                className="object-cover object-center opacity-40 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="space-y-4 max-w-3xl">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-600 text-white">
                    {project.statusBadge || project.status}
                  </span>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20">
                    {project.category}
                  </span>
                  {project.coordinates && (
                    <span className="text-xs text-slate-300 flex items-center space-x-1">
                      <Compass className="w-3.5 h-3.5 text-brand-400" />
                      <span>{project.coordinates}</span>
                    </span>
                  )}
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
                  {project.name}
                </h1>

                <p className="text-base sm:text-xl text-brand-200 font-medium">
                  {project.tagline}
                </p>

                <div className="flex items-center space-x-2 text-sm text-slate-300">
                  <MapPin className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>{project.location}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Key Information Bar */}
          <section className="bg-white border-b border-slate-200 py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-slate-800">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Property Type
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-1">
                    {project.propertyType}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Built-up Area
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-1">
                    {project.builtUpArea.split(" ")[0]} sq. ft.
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Configuration
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-1">
                    {project.configuration.split("+")[0]}
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => onOpenEnquiry(project.name)}
                    className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm shadow-md transition-colors flex items-center justify-center space-x-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Site Visit</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Main Content Layout */}
          <section className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Left 8 Columns: Details, Specs, Floor Plans, Gallery */}
                <div className="lg:col-span-8 space-y-16">
                  {/* Overview */}
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                    <h2 className="text-2xl font-bold text-slate-900">
                      Project Overview
                    </h2>
                    <p className="text-base text-slate-700 leading-relaxed font-normal">
                      {project.overview}
                    </p>

                    {/* Highlights */}
                    <div className="pt-4 border-t border-slate-100">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                        Key Features & Highlights
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.highlights.map((h, i) => (
                          <div key={i} className="flex items-start space-x-2.5">
                            <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm font-medium text-slate-700">
                              {h}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Architectural Renders Gallery */}
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-bold text-slate-900">
                        Architectural Renders & Elevation
                      </h2>
                      <span className="text-xs font-semibold text-slate-400">
                        Click image to expand
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {galleryImages.map((item, idx) => (
                        <div
                          key={idx}
                          onClick={() => handleOpenLightbox(idx)}
                          className="group relative h-60 rounded-2xl overflow-hidden cursor-pointer bg-slate-900"
                        >
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                          <div className="absolute bottom-3 right-3 p-2 rounded-lg bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="w-4 h-4" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Floor Plans */}
                  {project.floorPlans && project.floorPlans.length > 0 && (
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <h2 className="text-2xl font-bold text-slate-900">
                          Floor Plans & Layouts
                        </h2>
                        {/* Floor plan tabs */}
                        <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-xl">
                          {project.floorPlans.map((plan, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveFloorPlan(idx)}
                              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
                                activeFloorPlan === idx
                                  ? "bg-white text-slate-900 shadow-sm"
                                  : "text-slate-600 hover:text-slate-900"
                              }`}
                            >
                              Level {idx + 1}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Active Floor Plan Details */}
                      {project.floorPlans[activeFloorPlan] && (
                        <div className="space-y-4">
                          <h3 className="text-lg font-bold text-slate-900">
                            {project.floorPlans[activeFloorPlan].title}
                          </h3>

                          {/* Floor Plan Image if available */}
                          {project.floorPlans[activeFloorPlan].image && (
                            <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden border border-slate-200 bg-white p-2">
                              <Image
                                src={project.floorPlans[activeFloorPlan].image}
                                alt={project.floorPlans[activeFloorPlan].title}
                                fill
                                className="object-contain"
                              />
                            </div>
                          )}

                          <p className="text-sm text-slate-700 leading-relaxed">
                            {project.floorPlans[activeFloorPlan].description}
                          </p>

                          {/* Plan Specs pills */}
                          <div className="flex flex-wrap gap-2 pt-2">
                            {project.floorPlans[activeFloorPlan].specs.map((sp, i) => (
                              <span
                                key={i}
                                className="text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200 px-3 py-1 rounded-lg"
                              >
                                {sp}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Specifications Grid */}
                  {project.specs && (
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                      <h2 className="text-2xl font-bold text-slate-900">
                        Technical Specifications & Materials
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {Object.entries(project.specs).map(([key, val]) => (
                          <div
                            key={key}
                            className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1"
                          >
                            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                              {key.replace(/([A-Z])/g, " $1")}
                            </span>
                            <p className="text-xs text-slate-700 leading-relaxed font-medium">
                              {val}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Location Advantages Table */}
                  {project.locationAdvantages && (
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                      <div className="flex items-center space-x-2 text-brand-600">
                        <MapPin className="w-5 h-5" />
                        <h2 className="text-2xl font-bold text-slate-900">
                          Location Advantages & Connectivity
                        </h2>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                          <thead className="bg-slate-100 text-slate-700 uppercase font-bold text-[11px]">
                            <tr>
                              <th className="py-3 px-4 rounded-l-lg">Landmark / Institution</th>
                              <th className="py-3 px-4">Distance</th>
                              <th className="py-3 px-4 rounded-r-lg">Commute Time</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {project.locationAdvantages.map((item, idx) => (
                              <tr key={idx} className="hover:bg-slate-50">
                                <td className="py-3 px-4 font-semibold text-slate-900">
                                  {item.place}
                                </td>
                                <td className="py-3 px-4 text-brand-600 font-bold">
                                  {item.distance}
                                </td>
                                <td className="py-3 px-4 text-slate-600">
                                  {item.time}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right 4 Columns: Sticky Quick Enquiry Card */}
                <div className="lg:col-span-4 sticky top-28 space-y-6">
                  {/* Book Site Visit Form */}
                  <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-5">
                    <div className="border-b border-slate-100 pb-4">
                      <div className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                        SCHEDULE VISIT
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">
                        Visit {project.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Private guided walk with our senior housing advisor.
                      </p>
                    </div>

                    {submitted ? (
                      <div className="text-center py-6 space-y-3">
                        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <h4 className="text-lg font-bold text-slate-900">Visit Scheduled!</h4>
                        <p className="text-xs text-slate-600">
                          We will call you on <span className="font-semibold">{formState.phone}</span> to confirm your time.
                        </p>
                        <button
                          onClick={handleWhatsApp}
                          className="w-full bg-emerald-600 text-white font-semibold py-2.5 rounded-xl text-xs flex items-center justify-center space-x-2"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>Chat on WhatsApp</span>
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleEnquirySubmit} className="space-y-3.5">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            placeholder="Full Name"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            pattern="[0-9]{10}"
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                            placeholder="10-digit mobile"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Preferred Visit Date
                          </label>
                          <input
                            type="date"
                            value={formState.date}
                            onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-xl text-xs shadow-md transition-colors flex items-center justify-center space-x-2"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>{loading ? "Scheduling..." : "Book Site Visit Now"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleWhatsApp}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center space-x-2"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>Direct WhatsApp Enquiry</span>
                        </button>
                      </form>
                    )}

                    {/* Download Brochure Link */}
                    {project.brochureUrl && (
                      <div className="pt-2 border-t border-slate-100">
                        <a
                          href={project.brochureUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 px-4 rounded-xl text-xs transition-colors"
                        >
                          <Download className="w-4 h-4 text-brand-600" />
                          <span>Download Project PDF Brochure</span>
                        </a>
                      </div>
                    )}

                    {/* Verified Phone Support */}
                    <div className="text-center text-xs text-slate-500 pt-1">
                      Or call directly:{" "}
                      <a
                        href={`tel:${COMPANY_INFO.primaryPhone}`}
                        className="font-bold text-brand-600"
                      >
                        {COMPANY_INFO.primaryPhone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Lightbox Modal */}
          <LightboxModal
            isOpen={lightboxOpen}
            images={galleryImages}
            currentIndex={activeImageIndex}
            onClose={() => setLightboxOpen(false)}
            onIndexChange={setActiveImageIndex}
          />
        </>
      )}
    </Layout>
  );
}
