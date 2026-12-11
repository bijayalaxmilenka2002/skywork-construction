/**
 * @typedef {{
 *   instagram: string,
 *   youtube: string
 * }} SocialLinks
 *
 * @typedef {{
 *   name: string,
 *   eyebrow: string,
 *   heroHeadlineBefore: string,
 *   heroHeadlineLine2: string,
 *   heroHeadlineAccent: string,
 *   heroSupport: string,
 *   whoAreWe: string,
 *   vision: string,
 *   mission: string[],
 *   aboutStrengths: string[],
 *   address: string,
 *   officeLocation: string,
 *   phone: string,
 *   phonePlaceholderNote: string,
 *   whatsapp: string,
 *   email: string,
 *   reraNumber: string,
 *   googleReviewsUrl: string,
 *   socials: SocialLinks,
 *   brochureUrl: string
 * }} CompanyInfo
 *
 * @typedef {{ id: string, label: string, icon: string }} HeroFeatureHighlight
 *
 * @typedef {{
 *   id: string,
 *   src: string,
 *   thumb: string,
 *   alt: string,
 *   project: string,
 *   location: string,
 *   href: string
 * }} HeroSlide
 *
 * @typedef {{
 *   id: string,
 *   isText: boolean,
 *   numericTarget?: number,
 *   suffix?: string,
 *   value: string,
 *   subValue: string,
 *   label: string,
 *   icon: string
 * }} TrustStripStat
 *
 * @typedef {{ name: string, detail: string, iconKey: "building" | "mapPin" | "navigation" }} OfficeLandmark
 *
 * @typedef {{
 *   eyebrow: string,
 *   title: string,
 *   addressLines: string[],
 *   googleMapsUrl: string,
 *   mapEmbedUrl: string,
 *   mapTitle: string,
 *   highwayLabel: string,
 *   centerPin: { name: string, sub: string },
 *   landmarks: OfficeLandmark[]
 * }} OfficeLocationBanner
 */

/** @type {CompanyInfo} */
export const COMPANY_INFO = {
  name: "Sky Work Construction",
  eyebrow: "Bhubaneswar's Trusted Housing Partner",
  heroHeadlineBefore: "Your Legacy",
  heroHeadlineLine2: "Begins",
  heroHeadlineAccent: "Here.",
  heroSupport:
    "G+1 duplex villas in Gohira Chak and demarcated residential plots in Nilakantheswar, Bhubaneswar—built with RCC frames, wide 30-foot roads, and transparent pricing.",
  whoAreWe:
    "Sky Work Construction is a Bhubaneswar residential builder and land developer operating from N1/102, IRC Village. We build G+1 duplex villas at Skywork Gravity in Gohira Chak and sell demarcated residential plots at Skywork Nilakantha in Nilakantheswar near Infocity-2.",
  vision:
    "To build low-density RCC duplex homes and clearly demarcated residential plots along Bhubaneswar's growing corridors with complete legal documentation.",
  mission: [
    "Build practical, Vastu-compliant homes in well-connected Bhubaneswar localities.",
    "Provide itemized cost breakdowns upfront with zero hidden escalation charges.",
    "Support buyers directly from site visit and loan paperwork through key handover.",
  ],
  aboutStrengths: [
    "Itemized cost schedules upfront with clear land title documentation",
    "Vastu-compliant G+1 duplex and plot layouts designed for daylight and airflow",
    "Direct on-site coordination from first visit to registration and handover",
  ],
  address: "N1/102, IRC Village, Bhubaneswar - 751015, Odisha",
  officeLocation: "N1/102, IRC Village, Bhubaneswar",
  // Single verified phone number used consistently across the entire website
  phone: "+91 99381 90456",
  phonePlaceholderNote: "",
  whatsapp: "919938190456",
  email: "support@skyworkconstruction.com",
  reraNumber: "ORERA Details on Request",
  googleReviewsUrl:
    "https://www.google.com/search?q=Sky+Work+Construction+Bhubaneswar+Reviews",
  socials: {
    instagram: "https://www.instagram.com/skyworkconstruction/",
    youtube: "https://www.youtube.com/@skyworkconstruction",
  },
  brochureUrl: "/documents/Cloud-Elite-Brochure.pdf",
};

/** @type {HeroFeatureHighlight[]} */
export const HERO_FEATURE_HIGHLIGHTS = [
  { id: "modern", label: "Modern Designs", icon: "Home" },
  { id: "quality", label: "Quality Construction", icon: "Layers" },
  { id: "vastu", label: "Vastu Compliant", icon: "Compass" },
  { id: "timely", label: "On-Time Delivery", icon: "ShieldCheck" },
];

/** @type {HeroSlide[]} */
export const HERO_SLIDES = [
  {
    id: "gravity-clubhouse-duplex",
    src: "/images/optimized/sky-greens.webp",
    thumb: "/images/optimized/sky-greens.webp",
    alt: "Skywork Gravity luxury duplex villa and illuminated residential clubhouse at blue hour",
    project: "Skywork Gravity",
    location: "Gohira Chak, Bhubaneswar • Residential",
    href: "/projects/skywork-gravity",
  },
  {
    id: "gravity-duplex-row",
    src: "/images/optimized/contemporary-duplex.webp",
    thumb: "/images/optimized/contemporary-duplex.webp",
    alt: "Skywork Gravity front elevation of modern luxury G+1 duplex villas with glass balconies",
    project: "Skywork Gravity",
    location: "Gohira Chak • 400m from NH-16",
    href: "/projects/skywork-gravity",
  },
  {
    id: "gravity-illuminated-gate",
    src: "/images/optimized/sky-habitat.webp",
    thumb: "/images/optimized/sky-habitat.webp",
    alt: "Skywork Gravity grand illuminated gated entrance with palm landscaping at twilight",
    project: "Skywork Gravity Gate",
    location: "Gohira Chak, Bhubaneswar",
    href: "/projects/skywork-gravity",
  },
  {
    id: "gravity-avenue-view",
    src: "/images/optimized/villa-side-elevation.webp",
    thumb: "/images/optimized/villa-side-elevation.webp",
    alt: "Skywork Gravity duplex villas lining the illuminated 30-foot residential avenue",
    project: "Skywork Gravity",
    location: "30-Ft Paved Internal Avenue",
    href: "/projects/skywork-gravity",
  },
  {
    id: "gravity-aerial-master",
    src: "/images/optimized/sky-villas.webp",
    thumb: "/images/optimized/sky-villas.webp",
    alt: "Aerial golden-hour overview of the Skywork Gravity gated duplex villa community",
    project: "Skywork Gravity",
    location: "16 Exclusive G+1 Duplex Villas",
    href: "/projects/skywork-gravity",
  },
  {
    id: "nilakantha-plotting-hero",
    src: "/images/optimized/skywork-gravity-villa.webp",
    thumb: "/images/optimized/skywork-nilakantha.webp",
    alt: "Skywork Nilakantha residential plotting layout at Nilakantheswar near Infocity-2",
    project: "Skywork Nilakantha",
    location: "Nilakantheswar, Near Infocity-2 • Plotting",
    href: "/projects/skywork-nilakantha",
  },
];

/** @type {TrustStripStat[]} */
export const TRUST_STRIP_STATS = [
  {
    id: "rera",
    isText: true,
    value: "ORERA",
    subValue: "Clear-Title Documentation",
    label: "LEGAL COMPLIANCE",
    icon: "Building2",
  },
  {
    id: "villas",
    isText: false,
    numericTarget: 16,
    suffix: "",
    value: "16",
    subValue: "Skywork Gravity • Gohira Chak",
    label: "G+1 DUPLEX VILLAS",
    icon: "Award",
  },
  {
    id: "plots",
    isText: false,
    numericTarget: 18,
    suffix: "",
    value: "18",
    subValue: "Skywork Nilakantha • Nilakantheswar",
    label: "DEMARCATED PLOTS",
    icon: "Layers",
  },
  {
    id: "roads",
    isText: true,
    value: "30 Ft",
    subValue: "Wide Paved Internal Avenues",
    label: "COMMUNITY ROADS",
    icon: "Users",
  },
];

/** @type {OfficeLocationBanner} */
export const OFFICE_LOCATION_BANNER = {
  eyebrow: "Registered Office",
  title: "Office Location",
  addressLines: [
    "N1/102, IRC Village",
    "Nayapalli, Bhubaneswar - 751015, Odisha",
  ],
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=N1%2F102+IRC+Village+Nayapalli+Bhubaneswar+751015+Odisha",
  mapEmbedUrl:
    "https://www.google.com/maps?q=N1%2F102%2C+IRC+Village%2C+Nayapalli%2C+Bhubaneswar%2C+Odisha+751015&t=m&z=16&output=embed&iwloc=near",
  mapTitle: "Sky Work Construction IRC Village Office Map",
  highwayLabel: "NH-16",
  centerPin: { name: "Sky Work Office", sub: "N1/102, IRC Village" },
  landmarks: [
    {
      name: "Jayadev Vihar Square",
      detail: "NH-16 Corridor",
      iconKey: "navigation",
    },
    {
      name: "IRC Village",
      detail: "Nayapalli Zone",
      iconKey: "building",
    },
    {
      name: "CRP Square",
      detail: "NH-16 Junction",
      iconKey: "mapPin",
    },
  ],
};
