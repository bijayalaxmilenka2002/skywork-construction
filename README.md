# Sky Work Construction — Anti-Gravity Website

**Concept:** *ANTI-GRAVITY — Homes that rise above the ordinary.*  
**Tagline:** `Your Legacy Begins`  
**Stack:** Next.js 14 (SSG) · React 18 · Tailwind CSS · GSAP + ScrollTrigger (`3.12.5`) · Lenis (`1.1.18`) · Lucide SVG Icons

---

## 1. Folder Structure

```text
public/
├── documents/Cloud-Elite-Brochure.pdf      # Gated brochure PDF
├── images/
│   ├── og-cover.jpg                        # 1200x630 full-colour Open Graph image
│   └── optimized/*.webp                    # WebP architectural & site images
├── robots.txt
└── sitemap.xml
src/
├── components/
│   ├── home/
│   │   ├── HeroSection.js                  # Mask-reveal H1, cloud drift, mouse parallax
│   │   ├── TrustStripSection.js            # ORERA block & animated counters
│   │   ├── CloudElitePinnedSection.js      # GSAP pinned scroll showcase + brochure gate
│   │   ├── AllProjectsSection.js           # Filterable project cards (Ongoing/Upcoming/Completed)
│   │   ├── WhySkyWorkSection.js            # 4 proof tiles
│   │   ├── BuyingTimelineSection.js        # 5-step SVG stroke-dashoffset timeline
│   │   ├── ConstructionProgressSection.js  # Dated site progress cards
│   │   ├── GallerySection.js               # 3-column floating parallax masonry + Lightbox
│   │   ├── TestimonialsSection.js          # Verified resident reviews + Google link
│   │   └── EnquirySection.js               # +91 validation, honeypot, WhatsApp & map
│   ├── layout/
│   │   ├── Header.js                       # Transparent-to-navy, hide-on-scroll-down
│   │   ├── Footer.js                       # Single footer with RERA, links, social
│   │   └── Layout.js
│   ├── seo/SeoHead.js                      # Canonical, 1200x630 OG, Organization & Residence JSON-LD
│   └── ui/
│       ├── BrochureGateModal.js            # Name + +91 phone gate for brochure download
│       ├── EnquiryModal.js                 # Site visit modal with +91 validation & honeypot
│       ├── LightboxModal.js                # Keyboard-accessible full-screen image viewer
│       ├── MobileActionBar.js              # Mobile sticky bar: Call | WhatsApp | Enquire
│       ├── Preloader.js                    # Skippable <=1s logo rising preloader
│       └── ProjectCard.js                  # -12px hover lift + extending gold underline arrow
├── data/companyData.js                     # Centralized content & [PLACEHOLDER] tokens
├── pages/
│   ├── _app.js, _document.js, index.js, about.js, gallery.js, contact.js, 404.js
│   └── projects/[slug].js, projects/index.js
├── styles/
│   ├── tokens.css                          # Design system CSS variables
│   └── globals.css                         # Base styles, clamp() typography & shine utilities
└── utils/
    ├── animations.js                       # Commented GSAP + ScrollTrigger + Lenis controller
    └── analytics.js                        # Event dispatcher (call, WhatsApp, brochure, form)
```

---

## 2. How to Swap `[PLACEHOLDER]` Values

All placeholders live in **`src/data/companyData.js`**:

1. **ORERA Registration Numbers:**
   - Replace `COMPANY_INFO.reraNumber` (`[ORERA-REG-PLACEHOLDER]`).
   - Replace `CLOUD_ELITE_FEATURED.reraNumber` and each project's `reraNumber` (`[RERA NO. PLACEHOLDER]`).
2. **Verified Statistics:**
   - Update `TRUST_STRIP_STATS` (`numericTarget` and `label`) with exact company numbers.
3. **Starting Prices:**
   - Replace `CLOUD_ELITE_FEATURED.startingPrice` and each project's `startingPrice` (`[PRICE PLACEHOLDER]`).
4. **Phone Number & WhatsApp:**
   - Update `COMPANY_INFO.phone` and `COMPANY_INFO.whatsapp` (used everywhere consistently).
5. **Images & Google Maps:**
   - Drop updated `.webp` renders into `public/images/optimized/` and update paths in `companyData.js`.
   - Update `CLOUD_ELITE_FEATURED.mapEmbedUrl` or the Rasulgarh iframe URL in `EnquirySection.js` with exact Google Maps embed coordinates.

---

## 3. Running & Deploying

```bash
npm install
npm run dev      # Local preview at http://localhost:3000
npm run build    # Production static + SSG verification
```

Push to `main` on GitHub (`bijayalaxmilenka2002/skywork-construction`) — Vercel automatically builds and deploys updates to `https://skywork-construction.vercel.app/`.
