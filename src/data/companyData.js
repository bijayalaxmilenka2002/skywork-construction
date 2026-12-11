/**
 * Compatibility barrel re-exporting all modular typed data modules in `src/data/`.
 * Prefer importing directly from `@/data/company`, `@/data/projects`, `@/data/services`,
 * `@/data/testimonials`, `@/data/gallery`, `@/data/faqs`, or `@/data/navigation`.
 */
export {
  COMPANY_INFO,
  HERO_FEATURE_HIGHLIGHTS,
  HERO_SLIDES,
  TRUST_STRIP_STATS,
  OFFICE_LOCATION_BANNER,
} from "./company";

export {
  FEATURED_PROJECT,
  FEATURED_PROJECT_LOCATION_BANNER,
  PROJECT_CATEGORY_OPTIONS,
  CONSTRUCTION_PROGRESS,
  PROJECTS,
} from "./projects";

export { WHY_SKY_WORK, BUYING_TIMELINE } from "./services";
export { TESTIMONIALS } from "./testimonials";
export {
  GALLERY_CATEGORIES,
  RESIDENTIAL_SHOWCASE_PHOTOS,
  RESIDENTIAL_INTERIOR_PHOTOS,
  GALLERY_PROJECT_GROUPS,
  GALLERY_ITEMS,
} from "./gallery";
export { CONTACT_FAQS, ENQUIRY_INFO_OPTIONS } from "./faqs";
export {
  NAV_LINKS,
  PROJECT_CATEGORY_NAV,
  FOOTER_QUICK_LINKS,
  PAGE_BREADCRUMBS,
  buildProjectBreadcrumbs,
  buildBlogBreadcrumbs,
} from "./navigation";
