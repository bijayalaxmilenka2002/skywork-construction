/**
 * @typedef {"All" | "Exterior" | "Community" | "Progress" | "Blueprints"} GalleryCategory
 *
 * @typedef {{
 *   id: string,
 *   title: string,
 *   project: string,
 *   category: string,
 *   image: string,
 *   width: number,
 *   height: number,
 *   desc: string
 * }} ResidentialShowcasePhoto
 *
 * @typedef {{
 *   id: number,
 *   title: string,
 *   category: Exclude<GalleryCategory, "All">,
 *   image: string,
 *   width: number,
 *   height: number,
 *   project: string,
 *   desc: string
 * }} GalleryItem
 */

/** @type {GalleryCategory[]} */
export const GALLERY_CATEGORIES = [
  "All",
  "Exterior",
  "Community",
  "Progress",
  "Blueprints",
];

/** @type {ResidentialShowcasePhoto[]} */
export const RESIDENTIAL_SHOWCASE_PHOTOS = [
  {
    id: "res-zip-1",
    title: "Luxury Duplex & Clubhouse Elevation",
    project: "Skywork Gravity",
    category: "Residential",
    image: "/images/optimized/sky-greens.webp",
    width: 1600,
    height: 901,
    desc: "Front-facing Skywork Gravity duplex residence alongside the illuminated two-level resident clubhouse.",
  },
  {
    id: "res-zip-2",
    title: "Contemporary G+1 Duplex Villa Row",
    project: "Skywork Gravity",
    category: "Residential",
    image: "/images/optimized/contemporary-duplex.webp",
    width: 1600,
    height: 900,
    desc: "Architectural stone accent towers, glass balconies, and individual gated porches at Skywork Gravity.",
  },
  {
    id: "res-zip-3",
    title: "Evening Villa Streetscape",
    project: "Skywork Gravity",
    category: "Residential",
    image: "/images/optimized/villa-side-elevation.webp",
    width: 1600,
    height: 901,
    desc: "Illuminated 30-foot wide internal residential avenue lined with Skywork Gravity duplex homes.",
  },
  {
    id: "res-zip-4",
    title: "Grand Illuminated Entry Gateway",
    project: "Skywork Gravity",
    category: "Residential",
    image: "/images/optimized/sky-habitat.webp",
    width: 1600,
    height: 900,
    desc: "Skywork Gravity controlled community entrance arch with warm lighting and palm landscaping.",
  },
  {
    id: "res-zip-5",
    title: "Golden-Hour Master Layout Aerial",
    project: "Skywork Gravity",
    category: "Residential",
    image: "/images/optimized/sky-villas.webp",
    width: 1600,
    height: 900,
    desc: "Aerial community overview showcasing synchronized duplex rows, clubhouse, and green park at Skywork Gravity.",
  },
  {
    id: "res-zip-6",
    title: "Community Children's Play Park",
    project: "Skywork Gravity",
    category: "Residential",
    image: "/images/optimized/community-playground.webp",
    width: 1600,
    height: 893,
    desc: "Dedicated landscaped outdoor children's play park inside the Skywork Gravity gated residential layout.",
  },
];

/** @type {GalleryItem[]} */
export const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Luxury Duplex & Clubhouse Facade",
    category: "Exterior",
    image: "/images/optimized/sky-greens.webp",
    width: 1600,
    height: 901,
    project: "Skywork Gravity",
    desc: "Blue-hour front elevation featuring illuminated clubhouse and duplex terraces at Skywork Gravity.",
  },
  {
    id: 2,
    title: "Contemporary Duplex Villa Row",
    category: "Exterior",
    image: "/images/optimized/contemporary-duplex.webp",
    width: 1600,
    height: 900,
    project: "Skywork Gravity",
    desc: "Front-facing G+1 villas with glass balconies and stone accent columns.",
  },
  {
    id: 3,
    title: "Skywork Gravity Illuminated Gate",
    category: "Community",
    image: "/images/optimized/sky-habitat.webp",
    width: 1600,
    height: 900,
    project: "Skywork Gravity",
    desc: "Grand arrival gateway with warm architectural lighting and palms.",
  },
  {
    id: 4,
    title: "Golden-Hour Community Aerial",
    category: "Community",
    image: "/images/optimized/sky-villas.webp",
    width: 1600,
    height: 900,
    project: "Skywork Gravity",
    desc: "Master-planned residential layout surrounded by greenery.",
  },
  {
    id: 5,
    title: "Evening Villa Streetscape",
    category: "Exterior",
    image: "/images/optimized/villa-side-elevation.webp",
    width: 1600,
    height: 901,
    project: "Skywork Gravity",
    desc: "30-foot wide illuminated residential avenue and landscaped setbacks.",
  },
  {
    id: 6,
    title: "Front Duplex Elevation & Car Porch",
    category: "Exterior",
    image: "/images/optimized/skywork-gravity-villa.webp",
    width: 1600,
    height: 758,
    project: "Skywork Gravity",
    desc: "Modern pergola terrace, glass balcony, and covered car parking.",
  },
  {
    id: 7,
    title: "Community Children's Play Park",
    category: "Community",
    image: "/images/optimized/community-playground.webp",
    width: 1600,
    height: 893,
    project: "Skywork Gravity",
    desc: "Dedicated outdoor landscaped play zone for families inside the gated enclave.",
  },
  {
    id: 8,
    title: "Structural RCC Site Inspection",
    category: "Progress",
    image: "/images/optimized/construction-site.webp",
    width: 1024,
    height: 683,
    project: "Skywork Gravity",
    desc: "Seismic-compliant RCC frame construction on active site.",
  },
  {
    id: 9,
    title: "Nilakantheswar Plotting Layout",
    category: "Blueprints",
    image: "/images/optimized/skywork-nilakantha.webp",
    width: 768,
    height: 1024,
    project: "Skywork Nilakantha",
    desc: "18 demarcated plots (Block A & Block B) at Nilakantheswar, Near Infocity-2.",
  },
];
