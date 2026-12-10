/**
 * @typedef {{ id: string, label: string }} BlogCategory
 * @typedef {{ heading: string, paragraphs: string[] }} BlogSection
 * @typedef {{
 *   slug: string,
 *   featured: boolean,
 *   category: string,
 *   topics: string[],
 *   title: string,
 *   excerpt: string,
 *   intro: string,
 *   publishedDate: string,
 *   readingTime: string,
 *   image: string,
 *   imageWidth: number,
 *   imageHeight: number,
 *   alt: string,
 *   supportingImage: string,
 *   supportingAlt: string,
 *   supportingCaption: string,
 *   keywords: string,
 *   sections: BlogSection[]
 * }} BlogPost
 */

/** @type {BlogCategory[]} */
export const BLOG_CATEGORIES = [
  { id: "All Blogs", label: "All Blogs" },
  { id: "Home Buying", label: "Home Buying" },
  { id: "Construction Tips", label: "Construction Tips" },
  { id: "Architecture & Design", label: "Architecture & Design" },
  { id: "Real Estate", label: "Real Estate" },
  { id: "Project Updates", label: "Project Updates" },
  { id: "Vastu & Living", label: "Vastu & Living" },
];

/** @type {BlogPost[]} */
export const BLOG_POSTS = [
  {
    slug: "why-duplex-villas-are-a-smart-choice-for-modern-families",
    featured: true,
    category: "Home Buying",
    topics: ["Home Buying", "Vastu & Living", "Architecture & Design"],
    title: "Why Duplex Villas Are a Smart Choice for Modern Families",
    excerpt:
      "Discover the benefits of duplex living, including spacious layouts, greater privacy, independent living and functional spaces for modern families.",
    intro:
      "Modern Indian families increasingly look beyond conventional apartment layouts toward homes that offer breathing room, natural light, and multi-generational comfort. Independent duplex villas bring together vertical space planning, outdoor terraces, and gated security inside cohesive residential neighbourhoods.",
    publishedDate: "Schedule TBA",
    readingTime: "5 min read",
    image: "/images/optimized/contemporary-duplex.webp",
    imageWidth: 1600,
    imageHeight: 900,
    alt: "Front-facing view of contemporary Indian G+1 duplex villas with private porches and glass balconies",
    supportingImage: "/images/optimized/sky-greens.webp",
    supportingAlt: "Illuminated residential duplex facade and landscaped clubhouse frontage at twilight",
    supportingCaption:
      "Gated duplex communities like Skywork Gravity balance independent frontages with shared clubhouse convenience.",
    keywords:
      "duplex villas Bhubaneswar, Skywork Gravity Gohira Chak, modern family homes Odisha, Sky Work Construction",
    sections: [
      {
        heading: "Clear Separation Between Social & Private Zones",
        paragraphs: [
          "A fundamental strength of duplex architecture is vertical zoning. Ground levels typically host welcoming living lounges, dining spaces, guest bedrooms, and covered parking porches, while upper floors dedicate quieter volume to master suites, family lounges, and study corners.",
          "This natural floor separation helps multi-generational households share mealtimes comfortably while giving working professionals, students, and grandparents undisturbed personal space throughout the day.",
        ],
      },
      {
        heading: "Independent Living Inside a Gated Community",
        paragraphs: [
          "Unlike standalone plots where homeowners handle perimeter security, street drainage, and road paving themselves, gated duplex communities pair private home entrances with shared infrastructure.",
          "Paved wide internal roads, controlled perimeter entry, dedicated car parking porches, and community open spaces give children safer play areas and homeowners greater peace of mind.",
        ],
      },
      {
        heading: "Functional Outdoor Volume & Daylight",
        paragraphs: [
          "Duplex layouts allow cross-ventilated windows on multiple walls, wide balconies, and rooftop terraces that standard single-floor apartments rarely offer.",
          "Natural ventilation and balanced orientation also improve daytime indoor brightness and thermal comfort across Odisha's coastal climate.",
        ],
      },
    ],
  },
  {
    slug: "10-essential-things-to-check-before-buying-a-new-home",
    featured: false,
    category: "Home Buying",
    topics: ["Home Buying", "Construction Tips"],
    title: "10 Essential Things to Check Before Buying a New Home",
    excerpt:
      "Evaluate location, layout, construction quality, documentation and site inspections before making a home-buying decision.",
    intro:
      "Purchasing a residential villa or apartment is both an emotional milestone and a major long-term financial commitment. Walking through a structured pre-purchase evaluation helps homebuyers verify build standards, legal clarity, and everyday practicality before signing an allotment.",
    publishedDate: "Schedule TBA",
    readingTime: "6 min read",
    image: "/images/optimized/blog-site-inspection.webp",
    imageWidth: 1376,
    imageHeight: 768,
    alt: "Civil engineers inspecting architectural blueprints in front of an active residential construction site",
    supportingImage: "/images/optimized/villa-side-elevation.webp",
    supportingAlt: "Illuminated residential streetscape showing finished external elevation and compound gates",
    supportingCaption:
      "Reviewing working drawings alongside completed elevations confirms build consistency.",
    keywords:
      "home buying checklist Bhubaneswar, property documentation check Odisha, RCC construction inspection",
    sections: [
      {
        heading: "1. Connectivity, Location & Neighbourhood Readiness",
        paragraphs: [
          "Evaluate practical proximity to major highways, schools, hospitals, workplaces, and grocery hubs—and visit the locality both during weekday rush hours and after dusk to check street lighting and drainage.",
        ],
      },
      {
        heading: "2. Layout Efficiency, Carpet Usable Area & Orientation",
        paragraphs: [
          "Look closely at furniture placement, corridor ratios, natural ventilation, bathroom wet-zone slopes, and directional alignment so every square foot serves daily living rather than dead passages.",
        ],
      },
      {
        heading: "3. Construction Quality, Material Specs & On-Site Supervision",
        paragraphs: [
          "Ask about structural RCC engineering standards, brick or block masonry curing practices, waterproofing treatments on roofs and bathrooms, and electrical earthing safety before committing.",
        ],
      },
      {
        heading: "4. Legal Title Verification, Approvals & Cost Transparency",
        paragraphs: [
          "Confirm project registration status, approved layout plans, land title clarity, and request an itemized cost schedule listing base price, parking, statutory taxes, and handover milestones upfront.",
        ],
      },
    ],
  },
  {
    slug: "modern-home-design-ideas-for-comfortable-living",
    featured: false,
    category: "Architecture & Design",
    topics: ["Architecture & Design", "Vastu & Living"],
    title: "Modern Home Design Ideas for Comfortable Living",
    excerpt:
      "Explore natural lighting, ventilation, functional layouts, balcony spaces and thoughtful interior design.",
    intro:
      "Great residential architecture starts with how a family actually moves through rooms from morning to night. Contemporary home design prioritizes daylight, cross-breezes, durable finishes, and clutter-free proportions over excessive ornamentation.",
    publishedDate: "Schedule TBA",
    readingTime: "5 min read",
    image: "/images/optimized/blog-modern-interior.webp",
    imageWidth: 1376,
    imageHeight: 768,
    alt: "Contemporary Indian luxury duplex interior with floor-to-ceiling sliding glass balcony doors and warm timber paneling",
    supportingImage: "/images/optimized/skywork-gravity-villa.webp",
    supportingAlt: "Modern Indian duplex facade featuring covered pergola terrace and glass balcony railings",
    supportingCaption:
      "Clean facade projections and generous balconies extend comfortable living outdoors.",
    keywords:
      "modern Indian home design, duplex interior ideas Bhubaneswar, natural light ventilation architecture",
    sections: [
      {
        heading: "Maximizing Daylight & Cross-Ventilation",
        paragraphs: [
          "Full-height UPVC sliding glazed doors opening onto deep balconies allow morning light deep into living-dining cores while protecting interiors from harsh afternoon glare and monsoon splash.",
        ],
      },
      {
        heading: "Warm Neutral Palettes & Low-Maintenance Finishes",
        paragraphs: [
          "Pairing cream vitrified flooring with warm walnut vertical slats, concealed recessed lighting, and matte metallic hardware establishes calm visual warmth without demanding intensive upkeep.",
        ],
      },
      {
        heading: "Open Flow Between Kitchen, Dining & Outdoor Sit-Outs",
        paragraphs: [
          "Visual continuity from kitchen counters to dining tables and landscaped balcony corners keeps everyday routines connected, bright, and spacious—especially during family gatherings.",
        ],
      },
    ],
  },
  {
    slug: "homebuyers-guide-to-choosing-a-location-in-bhubaneswar",
    featured: false,
    category: "Real Estate",
    topics: ["Real Estate", "Home Buying", "Project Updates"],
    title: "A Homebuyer's Guide to Choosing a Location in Bhubaneswar",
    excerpt:
      "Consider road connectivity, schools, healthcare, shopping and nearby workplaces when evaluating a residential location.",
    intro:
      "Bhubaneswar has grown steadily along its main arterial highways and IT corridors. Choosing the right locality depends on daily commute distances, approach road width, and nearby civic utilities.",
    publishedDate: "Schedule TBA",
    readingTime: "5 min read",
    image: "/images/optimized/sky-villas.webp",
    imageWidth: 1600,
    imageHeight: 900,
    alt: "Aerial golden-hour view of a master-planned residential community in Bhubaneswar surrounded by greenery",
    supportingImage: "/images/optimized/skywork-nilakantha.webp",
    supportingAlt: "Skywork Nilakantha plotted layout in Nilakantheswar near Infocity-2 showing wide road connectivity",
    supportingCaption:
      "Wide government road connectivity and organized internal plots in Nilakantheswar anchor long-term livability.",
    keywords:
      "best residential location Bhubaneswar, Gohira Chak NH-16 real estate, Nilakantheswar Infocity-2 plots Bhubaneswar",
    sections: [
      {
        heading: "Highway Connectivity & Daily Commute Corridors",
        paragraphs: [
          "Micro-markets along the NH-16 corridor such as Gohira Chak and fast-growing hubs like Nilakantheswar near Infocity-2 provide fast arterial access linking central Bhubaneswar, railway stations, and IT business hubs.",
        ],
      },
      {
        heading: "Access to Education, Healthcare & Urban Retail",
        paragraphs: [
          "Living within convenient driving reach of schools, universities, hospitals, and daily grocery markets makes daily routines easier for families.",
        ],
      },
      {
        heading: "Internal Infrastructure & Approach Road Width",
        paragraphs: [
          "Beyond the main locality name, inspect the immediate approach road connecting the property to the highway, storm-water grading, underground drainage provisions, and street width for smooth two-way traffic.",
        ],
      },
    ],
  },
  {
    slug: "understanding-the-different-stages-of-home-construction",
    featured: false,
    category: "Construction Tips",
    topics: ["Construction Tips", "Project Updates"],
    title: "Understanding the Different Stages of Home Construction",
    excerpt:
      "Explore structural framing, masonry, exterior finishing and final inspection in a residential build.",
    intro:
      "Following each stage of construction from excavation to finishing helps homebuyers review site updates accurately and check workmanship at every milestone.",
    publishedDate: "Schedule TBA",
    readingTime: "6 min read",
    image: "/images/optimized/blog-construction-stages.webp",
    imageWidth: 1376,
    imageHeight: 768,
    alt: "Two-storey Indian duplex villa in active RCC column and brick masonry construction stage",
    supportingImage: "/images/optimized/construction-site.webp",
    supportingAlt: "Site engineering review of structural plans during residential build progress",
    supportingCaption:
      "Stage-by-stage structural alignment and curing checks ensure long-term durability.",
    keywords:
      "stages of home construction India, RCC framing masonry plastering finishing residential build",
    sections: [
      {
        heading: "Stage 1: Substructure & Plinth Protection",
        paragraphs: [
          "Soil testing, column footing reinforcement, plinth beam casting, and anti-termite soil treatment establish the load-bearing base that anchors the entire duplex or apartment frame.",
        ],
      },
      {
        heading: "Stage 2: RCC Superstructure, Framing & Slab Casting",
        paragraphs: [
          "Reinforced cement concrete (RCC) columns, beams, staircases, and roof slabs create the seismic-resistant structural skeleton. Systematic concrete vibration and minimum water-curing intervals are vital here.",
        ],
      },
      {
        heading: "Stage 3: Masonry, Concealed Services & Waterproofing",
        paragraphs: [
          "Once shuttering is removed, brick or block masonry walls define room proportions, followed by concealed electrical conduits, plumbing pressure testing, and multi-coat bathroom and terrace waterproofing.",
        ],
      },
      {
        heading: "Stage 4: Plastering, Facade Weatherproofing & Final Inspection",
        paragraphs: [
          "Internal putty, vitrified tile laying, exterior weather-shield primer, balcony glass railings, and hardware testing culminate in a detailed pre-handover snag walkthrough with the homeowner.",
        ],
      },
    ],
  },
];

/**
 * Filter blog articles by selected category or topic tag.
 * @param {string} category
 * @param {BlogPost[]} [list]
 * @returns {BlogPost[]}
 */
export function filterBlogPostsByCategory(category, list = BLOG_POSTS) {
  if (!category || category === "All Blogs") return list;
  return list.filter(
    (post) => post.category === category || (post.topics && post.topics.includes(category))
  );
}
