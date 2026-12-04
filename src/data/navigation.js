/**
 * @typedef {{ name: string, href: string }} BreadcrumbItem
 * @typedef {{ label: string, href: string, hasDropdown?: boolean }} NavLinkItem
 * @typedef {{ label: string, href: string, desc: string, icon: "building" | "map" }} ProjectCategoryNavItem
 */

/** @type {NavLinkItem[]} */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects", hasDropdown: true },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/** @type {ProjectCategoryNavItem[]} */
export const PROJECT_CATEGORY_NAV = [
  {
    label: "Residential",
    href: "/projects?category=residential",
    desc: "Skywork Gravity • Gohira Chak",
    icon: "building",
  },
  {
    label: "Plotting",
    href: "/projects?category=plotting",
    desc: "Skywork Nilakantha • Nilakantheswar",
    icon: "map",
  },
];

/** @type {NavLinkItem[]} */
export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/** @type {Record<string, BreadcrumbItem[]>} */
export const PAGE_BREADCRUMBS = {
  about: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
  ],
  projects: [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
  ],
  gallery: [
    { name: "Home", href: "/" },
    { name: "Gallery", href: "/gallery" },
  ],
  blog: [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
  ],
  contact: [
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact" },
  ],
};

/**
 * Build breadcrumb items for a single project detail page.
 * @param {string} projectName
 * @param {string} slug
 * @returns {BreadcrumbItem[]}
 */
export function buildProjectBreadcrumbs(projectName, slug) {
  return [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: projectName, href: `/projects/${slug}` },
  ];
}

/**
 * Build breadcrumb items for a single blog article page.
 * @param {string} postTitle
 * @param {string} slug
 * @returns {BreadcrumbItem[]}
 */
export function buildBlogBreadcrumbs(postTitle, slug) {
  return [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: postTitle, href: `/blog/${slug}` },
  ];
}
