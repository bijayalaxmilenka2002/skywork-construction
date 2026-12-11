/**
 * @typedef {{
 *   src: string,
 *   alt: string,
 *   caption: string,
 *   width: number,
 *   height: number
 * }} FeaturedGalleryPhoto
 *
 * @typedef {{
 *   name: string,
 *   distance: number,
 *   unit: string,
 *   display: string,
 *   icon: "road" | "shopping" | "building" | "train" | "school"
 * }} FeaturedLandmark
 *
 * @typedef {{
 *   slug: string,
 *   name: string,
 *   summaryLine: string,
 *   startingPrice: string,
 *   reraNumber: string,
 *   builtUpArea: string,
 *   brochureUrl: string,
 *   gallery: FeaturedGalleryPhoto[],
 *   landmarks: FeaturedLandmark[],
 *   mapEmbedUrl: string
 * }} FeaturedProject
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
 *   landmarks: Array<{ name: string, detail: string, iconKey: "building" | "shopping" | "train" }>
 * }} FeaturedProjectLocationBanner
 *
 * @typedef {{
 *   id: "residential" | "plotting",
 *   label: string,
 *   eyebrow: string,
 *   summary: string,
 *   badge: string,
 *   thumb: string
 * }} ProjectCategoryOption
 *
 * @typedef {{
 *   id: string,
 *   project: string,
 *   stage: string,
 *   date: string,
 *   image: string,
 *   width: number,
 *   height: number,
 *   caption: string
 * }} ConstructionProgressItem
 *
 * @typedef {{
 *   title: string,
 *   image: string,
 *   description: string,
 *   specs: string[]
 * }} ProjectFloorPlan
 *
 * @typedef {{ name: string }} ProjectAmenity
 *
 * @typedef {{ place: string, distance: string, time: string }} ProjectLocationAdvantage
 *
 * @typedef {{
 *   slug: string,
 *   name: string,
 *   division: "Residential" | "Plotting",
 *   tagline: string,
 *   category: string,
 *   propertyType: string,
 *   bhkRange: string,
 *   startingPrice: string,
 *   reraNumber: string,
 *   status: string,
 *   statusBadge: string,
 *   locality: string,
 *   location: string,
 *   coordinates: string,
 *   builtUpArea: string,
 *   configuration: string,
 *   featuredImage: string,
 *   imageWidth: number,
 *   imageHeight: number,
 *   gallery: string[],
 *   overview: string,
 *   highlights: string[],
 *   specs: Record<string, string>,
 *   floorPlans: ProjectFloorPlan[],
 *   amenities: ProjectAmenity[],
 *   locationAdvantages: ProjectLocationAdvantage[]
 * }} Project
 */

/** @type {FeaturedProject} */
export const FEATURED_PROJECT = {
  slug: "skywork-gravity",
  name: "Skywork Gravity",
  summaryLine:
    "16 G+1 Duplex Villas • 400m from NH-16 • Clubhouse & 30-Ft Road • Gohira Chak, Bhubaneswar",
  startingPrice: "Price on Request",
  reraNumber: "ORERA Details on Request",
  builtUpArea: "1,350 sq. ft. (Block A & Block B • 2+2 BHK Duplex)",
  brochureUrl: "/documents/Cloud-Elite-Brochure.pdf",
  gallery: [
    {
      src: "/images/optimized/contemporary-duplex.webp",
      alt: "Skywork Gravity G+1 duplex villas front elevation in Gohira Chak, Bhubaneswar",
      caption: "Front Duplex Row",
      width: 1600,
      height: 900,
    },
    {
      src: "/images/optimized/sky-greens.webp",
      alt: "Skywork Gravity illuminated clubhouse and luxury duplex facade",
      caption: "Clubhouse & Villa Frontage",
      width: 1600,
      height: 901,
    },
    {
      src: "/images/optimized/sky-habitat.webp",
      alt: "Skywork Gravity grand illuminated gated entrance arch at twilight",
      caption: "Grand Entrance Gate",
      width: 1600,
      height: 900,
    },
    {
      src: "/images/optimized/villa-side-elevation.webp",
      alt: "Skywork Gravity 30-foot wide illuminated evening streetscape",
      caption: "Evening 30-Ft Avenue",
      width: 1600,
      height: 901,
    },
  ],
  landmarks: [
    { name: "NH-16 Highway Access", distance: 0.4, unit: "km", display: "400 m", icon: "road" },
    { name: "DN Regalia Mall", distance: 3.5, unit: "km", display: "3.5 km", icon: "shopping" },
    { name: "Infocity-2 IT Hub", distance: 3.5, unit: "km", display: "3.5 km", icon: "building" },
    { name: "Khordha Railway Station", distance: 5.2, unit: "km", display: "5.2 km", icon: "train" },
    { name: "Biju Patnaik Airport (BBI)", distance: 13, unit: "km", display: "13 km", icon: "school" },
  ],
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14976.197640212!2d85.7380!3d20.2185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a66b2d2b7b1f%3A0x6c42d3e2b6b0a6e!2sJanla%2C%20Odisha!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
};

/** @type {FeaturedProjectLocationBanner} */
export const FEATURED_PROJECT_LOCATION_BANNER = {
  eyebrow: "Location",
  title: "Project Location",
  addressLines: ["Gohira Chak, NH-16 Corridor", "Bhubaneswar, Odisha"],
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Gohira+Chak+Janla+NH+16+Bhubaneswar+Odisha",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Gohira+Chak+Bhubaneswar+Odisha&t=m&z=15&output=embed&iwloc=near",
  mapTitle: "Skywork Gravity Gohira Chak Live Map",
  highwayLabel: "NH-16",
  centerPin: { name: "Skywork Gravity", sub: "Gohira Chak" },
  landmarks: [
    { iconKey: "building", name: "Infocity-2 IT Hub", detail: "(3.5 km)" },
    { iconKey: "shopping", name: "DN Regalia Mall", detail: "(3.5 km)" },
    { iconKey: "train", name: "Khordha Railway Station", detail: "(5.2 km)" },
  ],
};

/** @type {ProjectCategoryOption[]} */
export const PROJECT_CATEGORY_OPTIONS = [
  {
    id: "residential",
    label: "Residential",
    eyebrow: "01 · Residential Project",
    summary: "Skywork Gravity — Gohira Chak, Bhubaneswar • 16 G+1 Duplex Villas",
    badge: "Skywork Gravity • 14 Photos",
    thumb: "/images/optimized/sky-greens.webp",
  },
  {
    id: "plotting",
    label: "Plotting",
    eyebrow: "02 · Plotting Project",
    summary: "Skywork Nilakantha — Nilakantheswar, Near Infocity-2 • 18 Demarcated Plots",
    badge: "Nilakantheswar • 18 Plots",
    thumb: "/images/optimized/skywork-nilakantha.webp",
  },
];

/** @type {ConstructionProgressItem[]} */
export const CONSTRUCTION_PROGRESS = [
  {
    id: "prog-1",
    project: "Skywork Gravity — Gohira Chak",
    stage: "Superstructure & Masonry",
    date: "March 2026",
    image: "/images/optimized/construction-site.webp",
    width: 1024,
    height: 683,
    caption:
      "RCC framing, column casting, and seismic brick masonry works advancing on schedule.",
  },
  {
    id: "prog-2",
    project: "Skywork Gravity — Block A & B",
    stage: "Facade & Elevation Finishing",
    date: "January 2026",
    image: "/images/optimized/skywork-gravity-exterior.webp",
    width: 1600,
    height: 758,
    caption:
      "Block A and Block B facade plastering, balcony railings, and weather-shield priming underway.",
  },
  {
    id: "prog-3",
    project: "Skywork Gravity — Aerial Layout",
    stage: "30-Ft Avenue & Township Infra",
    date: "November 2025",
    image: "/images/optimized/sky-villas.webp",
    width: 1600,
    height: 900,
    caption:
      "Internal 30-foot paved avenue grading, underground STP lines, and community perimeter lighting.",
  },
];

/** @type {Project[]} */
export const PROJECTS = [
  {
    slug: "skywork-gravity",
    name: "Skywork Gravity",
    division: "Residential",
    tagline: "16 G+1 Duplex Villas on a 30-Ft Paved Road Near NH-16",
    category: "Gated Duplex Community",
    propertyType: "16 G+1 Duplex Villas",
    bhkRange: "2+2 BHK Duplex",
    startingPrice: "Price on Request",
    reraNumber: "ORERA Details on Request",
    status: "Ongoing",
    statusBadge: "Ongoing",
    locality: "Gohira Chak, Bhubaneswar",
    location: "Gohira Chak, Janla, Bhubaneswar (400m from NH-16)",
    coordinates: "20.2198° N, 85.7390° E",
    builtUpArea: "1,350 sq. ft.",
    configuration: "2+2 BHK Duplex Villas · Block A & Block B",
    featuredImage: "/images/optimized/contemporary-duplex.webp",
    imageWidth: 1600,
    imageHeight: 900,
    gallery: [
      "/images/optimized/contemporary-duplex.webp",
      "/images/optimized/sky-greens.webp",
      "/images/optimized/sky-habitat.webp",
      "/images/optimized/villa-side-elevation.webp",
      "/images/optimized/sky-villas.webp",
      "/images/optimized/community-playground.webp",
      "/images/optimized/skywork-gravity-villa.webp",
      "/images/interiors/living-dining-open-plan.jpeg",
      "/images/interiors/dining-living-hall.jpeg",
      "/images/interiors/dining-kitchen-vista.jpeg",
      "/images/interiors/modular-kitchen.jpeg",
      "/images/interiors/master-bedroom-wardrobe.jpeg",
      "/images/interiors/master-bedroom-suite.jpeg",
      "/images/interiors/designer-bathroom-wide.jpeg",
      "/images/interiors/designer-bathroom-vanity.jpeg",
      "/images/optimized/skywork-gravity-master-plan.webp",
      "/images/optimized/skywork-gravity-block-a-plan.webp",
      "/images/optimized/skywork-gravity-block-b-plan.webp",
    ],
    overview:
      "Skywork Gravity is a gated residential community of 16 exclusive G+1 duplex villas at Gohira Chak, Bhubaneswar — 400 metres from NH-16. Two synchronized rows (Block A Units 100–107 and Block B Units 200–207) flank a 30-foot paved internal road featuring a modern clubhouse, gymnasium, children's play park, and entrance security.",
    highlights: [
      "Only 16 private duplex villas across Block A & Block B",
      "400 metres from National Highway 16 (NH-16)",
      "30-foot wide central paved internal roadway with avenue lighting",
      "Dedicated Clubhouse with Gymnasium & landscaped children's play park",
      "Double car parking porch and 12×16 ft private balcony",
      "Integrated Sewage Treatment Plant (STP) & rainwater harvesting",
    ],
    specs: {
      structure: "RCC framed structure designed to seismic safety standards.",
      flooring:
        "Vitrified tile flooring across living, dining, and bedrooms; anti-skid tiles in wet zones.",
      doors: "Veneered main entrance door; laminated internal flush shutters.",
      windows: "Powder-coated sliding aluminium / UPVC glazed windows with safety grills.",
      kitchen: "Polished granite counter with stainless steel sink and glazed dado.",
      toilets: "Branded sanitary ware and chrome-plated fixtures.",
      electrical: "Concealed fire-retardant copper wiring with modular switches.",
      environment: "Sewage Treatment Plant (STP) and rainwater harvesting system.",
    },
    floorPlans: [
      {
        title: "Block A Villas (Units 100–107) · South Facing",
        image: "/images/optimized/skywork-gravity-block-a-plan.webp",
        description:
          "South-facing duplex layout featuring master bedroom, second bedroom, living-dining, open kitchen, two toilets, double car parking, and a 12×16 ft upper private balcony.",
        specs: [
          "Area: 1,350 sq. ft.",
          "Orientation: South-Facing",
          "Balcony: 12' × 16'",
          "Double Car Porch",
        ],
      },
      {
        title: "Block B Villas (Units 200–207) · North Facing",
        image: "/images/optimized/skywork-gravity-block-b-plan.webp",
        description:
          "North-facing mirrored G+1 duplex architecture with central staircase core linking ground reception to first-floor suites.",
        specs: [
          "Area: 1,350 sq. ft.",
          "Orientation: North-Facing",
          "Balcony: 12' × 16'",
          "Double Car Porch",
        ],
      },
      {
        title: "Master Community Layout",
        image: "/images/optimized/skywork-gravity-master-plan.webp",
        description:
          "Two parallel rows of 8 villas flanking a 30-foot internal road with entrance security office, clubhouse, and gym.",
        specs: ["16 Total Villas", "30 ft Internal Road", "Entrance Clubhouse & Gym"],
      },
    ],
    amenities: [
      { name: "Clubhouse & Gym" },
      { name: "Children's Play Park" },
      { name: "30-Ft Internal Road" },
      { name: "24/7 Gated Security" },
      { name: "Sewage Treatment Plant" },
      { name: "Rainwater Harvesting" },
    ],
    locationAdvantages: [
      { place: "NH-16 Highway Access", distance: "400 m", time: "2 mins walk" },
      { place: "DN Regalia Mall", distance: "3.5 km", time: "6 mins drive" },
      { place: "Infocity-2 IT Hub", distance: "3.5 km", time: "6 mins drive" },
      { place: "Khordha / Jatani Railway Station", distance: "5.2 km", time: "9 mins drive" },
      { place: "Biju Patnaik Airport (BBI)", distance: "13 km", time: "22 mins drive" },
    ],
  },
  {
    slug: "skywork-nilakantha",
    name: "Skywork Nilakantha",
    division: "Plotting",
    tagline: "18 Demarcated Residential Plots at Nilakantheswar, Near Infocity-2",
    category: "Residential Plotting",
    propertyType: "Residential Plots (Block A & Block B)",
    bhkRange: "30'×52' & 40'×52' Plots",
    startingPrice: "Price on Request",
    reraNumber: "ORERA Details on Request",
    status: "Ongoing",
    statusBadge: "Plotting",
    locality: "Nilakantheswar, Near Infocity-2, Bhubaneswar",
    location: "Nilakantheswar, Near Infocity-2, Bhubaneswar (30' Wide Govt. Road)",
    coordinates: "20.2300° N, 85.7500° E",
    builtUpArea: "1,560 – 2,080 sq. ft.",
    configuration: "18 Plots • Block A (100–108) & Block B (200–208)",
    featuredImage: "/images/optimized/skywork-nilakantha.webp",
    imageWidth: 768,
    imageHeight: 1024,
    gallery: ["/images/optimized/skywork-nilakantha.webp"],
    overview:
      "Skywork Nilakantha is our demarcated residential plotting project located in Nilakantheswar, near Infocity-2, Bhubaneswar. It comprises 18 well-planned residential plots across Block A (Units 100–108) and Block B (Units 200–208), connected directly from a 30-foot wide government road onto an illuminated 30-foot paved internal road.",
    highlights: [
      "Located in Nilakantheswar, near Infocity-2, Bhubaneswar",
      "18 demarcated plots across Block A (100–108) & Block B (200–208)",
      "Plot dimensions: 40' × 52' (2,080 sq. ft.) & 30' × 52' (1,560 sq. ft.)",
      "Direct entry from the 30-foot Wide Govt. Road",
      "30-foot paved central internal road with avenue lighting",
      "Clearly demarcated boundaries ready for house construction",
    ],
    specs: {
      location: "Nilakantheswar, Near Infocity-2, Bhubaneswar.",
      totalUnits:
        "18 demarcated residential plots across Block A (100–108) and Block B (200–208).",
      cornerPlots:
        "Plots 100, 101, 108 (Block A) & 200, 201, 208 (Block B) measuring 40' × 52' (2,080 sq. ft.).",
      standardPlots:
        "Plots 102–107 (Block A) & 202–207 (Block B) measuring 30' × 52' (1,560 sq. ft.).",
      roadAccess:
        "30' Wide Govt. Road frontage leading directly into a 30' paved internal community road.",
    },
    floorPlans: [
      {
        title: "Master Plotting Layout — Nilakantheswar (Block A & Block B)",
        image: "/images/optimized/skywork-nilakantha.webp",
        description:
          "Master layout in Nilakantheswar near Infocity-2 featuring Block A (100–108) and Block B (200–208) flanking a central 30-foot internal road connected to the 30-foot Wide Govt. Road.",
        specs: [
          "18 Total Plots",
          "40' × 52' & 30' × 52'",
          "30' Wide Govt. Road",
          "30' Internal Road",
        ],
      },
    ],
    amenities: [
      { name: "30' Wide Govt. Road Access" },
      { name: "30' Paved Internal Road" },
      { name: "Avenue Lighting & Greenery" },
      { name: "Clearly Demarcated Plots" },
    ],
    locationAdvantages: [
      { place: "Nilakantheswar Micro-Market", distance: "Project Site", time: "Direct" },
      { place: "Infocity-2 IT Corridor", distance: "Immediate Vicinity", time: "Short drive" },
      { place: "30' Wide Govt. Road Frontage", distance: "Direct Entry", time: "On-site" },
    ],
  },
];
