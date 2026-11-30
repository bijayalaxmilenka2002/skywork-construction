import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { COMPANY_INFO, PROJECTS } from "@/data/companyData";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  CheckCircle2,
  Calendar,
  HelpCircle
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    project: "Cloud Elite",
    preferredTime: "Morning (10 AM - 1 PM)",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Sky Work Construction team!\nName: ${formData.fullName || "Prospective Buyer"}\nProject: ${formData.project}\nPhone: ${formData.phone || "Not specified"}\nMessage: ${formData.message || "I would like to discuss property details."}`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${text}`, "_blank");
  };

  const faqs = [
    {
      q: "Can I book a site visit on weekends?",
      a: "Yes! Our sales and engineering teams conduct personalized site walkthroughs Monday through Sunday between 9:00 AM and 6:30 PM. Please book in advance so we can arrange dedicated transport if needed."
    },
    {
      q: "Are Sky Work residential projects Vastu-compliant?",
      a: "Yes, 100%. All our floor layouts—including Skywork Gravity villas and Cloud Elite duplexes—are designed in strict accordance with Vastu Shastra principles for harmony, prosperity, and optimal airflow."
    },
    {
      q: "Do you offer bank home loan assistance?",
      a: "We have pre-approved tie-ups with leading nationalized and private banks (SBI, HDFC, ICICI, Bank of Baroda). Our team assists with complete loan documentation and quick sanction."
    },
    {
      q: "What documents are provided at handover?",
      a: "You receive the Registered Sale Deed, Mutation Certificates, Occupancy & Completion clearances, approved architectural blueprint sets, electricity/water meters in your name, and a 1-year complimentary builder warranty."
    }
  ];

  return (
    <Layout
      title="Contact Us"
      description="Get in touch with Sky Work Construction. Office: Plot No-1220, Satya Vihar, Rasulgarh, Bhubaneswar. Phone: +91 99388 05566."
    >
      {({ onOpenEnquiry }) => (
        <>
          {/* Header */}
          <section className="relative py-24 bg-navy-900 text-white overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-300 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <span>BHUBANESWAR HEADQUARTERS</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
                Contact <span className="text-brand-400">Sky Work.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
                Have questions regarding our ongoing duplex communities, pricing, or customized home designs? We are here to assist you every step of the way.
              </p>
            </div>
          </section>

          {/* Contact Cards & Form Section */}
          <section className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* 3 Contact Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {/* Office */}
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Registered Office</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {COMPANY_INFO.address}
                  </p>
                  <div className="text-xs text-brand-600 font-semibold pt-1">
                    Rasulgarh, Bhubaneswar - 751010
                  </div>
                </div>

                {/* Phones */}
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Direct Phone Numbers</h3>
                  <div className="text-xs text-slate-700 space-y-1">
                    <div>
                      <a href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, "")}`} className="hover:text-brand-600 font-bold block">
                        {COMPANY_INFO.phones[0]} (Primary)
                      </a>
                    </div>
                    <div>
                      <a href={`tel:${COMPANY_INFO.phones[1].replace(/\s+/g, "")}`} className="hover:text-brand-600 font-bold block">
                        {COMPANY_INFO.phones[1]} (Support)
                      </a>
                    </div>
                  </div>
                  <div className="text-xs text-emerald-600 font-semibold pt-1">
                    Mon - Sun: 9:00 AM - 7:00 PM
                  </div>
                </div>

                {/* Email */}
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Email Enquiries</h3>
                  <div className="text-xs text-slate-700 space-y-1">
                    <div>
                      <a href={`mailto:${COMPANY_INFO.primaryEmail}`} className="hover:text-brand-600 font-bold block">
                        {COMPANY_INFO.primaryEmail}
                      </a>
                    </div>
                    <div>
                      <a href="mailto:contact@skyworkconstruction.com" className="hover:text-brand-600 block">
                        contact@skyworkconstruction.com
                      </a>
                    </div>
                  </div>
                  <div className="text-xs text-slate-400 pt-1">
                    Quick response within 2 business hours
                  </div>
                </div>
              </div>

              {/* Form & Map Split Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Form */}
                <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                      Send a Direct Message
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Fill out the form below and an advisor will get back to you with project brochures and pricing.
                    </p>
                  </div>

                  {submitted ? (
                    <div className="text-center py-10 space-y-4">
                      <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900">Message Received!</h3>
                      <p className="text-sm text-slate-600">
                        Thank you, {formData.fullName}. Our team has received your message regarding {formData.project}.
                      </p>
                      <button
                        onClick={handleWhatsApp}
                        className="inline-flex items-center space-x-2 bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl text-xs transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Chat on WhatsApp Instantly</span>
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            placeholder="Full Name"
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            pattern="[0-9]{10}"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="10-digit mobile"
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Email Address
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="name@example.com"
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Interested Project *
                          </label>
                          <select
                            value={formData.project}
                            onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                          >
                            {PROJECTS.map((p) => (
                              <option key={p.slug} value={p.name}>
                                {p.name} ({p.status})
                              </option>
                            ))}
                            <option value="General Residential Enquiry">General Consultation</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Message / Details
                        </label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Your budget preference, preferred unit size, or questions..."
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                        />
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row gap-3">
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 rounded-xl text-sm transition-colors flex items-center justify-center space-x-2"
                        >
                          <Send className="w-4 h-4" />
                          <span>{loading ? "Submitting..." : "Send Message"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleWhatsApp}
                          className="inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>WhatsApp</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                {/* Map & Office Context */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-4">
                    <h3 className="text-lg font-bold text-slate-900">
                      Bhubaneswar Office Location
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Conveniently located at Satya Vihar, Rasulgarh with direct access from NH-16 and Cuttack-Puri Road.
                    </p>

                    {/* Google Maps Embed iframe */}
                    <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden border border-slate-200">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14969.570182602717!2d85.86178!3d20.29486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19098bc29731ad%3A0xb3fc7a3d3c8c5192!2sRasulgarh%2C%20Bhubaneswar%2C%20Odisha!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Sky Work Construction Rasulgarh Office"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQs Section */}
              <div className="mt-20 pt-16 border-t border-slate-200">
                <div className="max-w-3xl mx-auto space-y-6">
                  <div className="text-center space-y-2">
                    <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-brand-600 uppercase tracking-widest">
                      <HelpCircle className="w-4 h-4" />
                      <span>FREQUENTLY ASKED QUESTIONS</span>
                    </div>
                    <h2 className="text-3xl font-black text-slate-900">
                      Everything You Need to Know
                    </h2>
                  </div>

                  <div className="space-y-4 pt-4">
                    {faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2 shadow-sm"
                      >
                        <h4 className="text-sm font-bold text-slate-900">
                          {faq.q}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </Layout>
  );
}
