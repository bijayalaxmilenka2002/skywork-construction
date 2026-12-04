import Head from "next/head";
import { useRouter } from "next/router";
import { COMPANY_INFO } from "@/data/companyData";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://skywork-construction.vercel.app";

export default function SeoHead({
  title,
  description = COMPANY_INFO.heroSupport,
  keywords = "Sky Work Construction, Bhubaneswar real estate, Skywork Gravity Gohira Chak, Skywork Nilakantha Nilakantheswar, duplex villas Bhubaneswar, residential plots Infocity-2 Odisha",
  ogImage = "/images/og-cover.jpg",
  ogType = "website",
  breadcrumbs = null,
  structuredData = null,
  noindex = false,
}) {
  const router = useRouter();
  const cleanPath = (router.asPath || "/").split("?")[0].split("#")[0];
  const canonicalUrl = `${SITE_URL}${cleanPath === "/" ? "" : cleanPath}`;
  const absoluteOgImage = ogImage.startsWith("http")
    ? ogImage
    : `${SITE_URL}${ogImage}`;

  const fullTitle = title
    ? `${title} | ${COMPANY_INFO.name}`
    : `${COMPANY_INFO.name} – Residential Homes & Duplex Villas in Bhubaneswar`;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY_INFO.name,
    url: SITE_URL,
    logo: `${SITE_URL}/images/optimized/logo-main.webp`,
    image: `${SITE_URL}/images/og-cover.jpg`,
    description: COMPANY_INFO.whoAreWe,
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No-1220, Satya Vihar, Rasulgarh",
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      postalCode: "751010",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 20.29486,
      longitude: 85.86178,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    sameAs: [COMPANY_INFO.socials.instagram, COMPANY_INFO.socials.youtube],
  };

  const breadcrumbSchema =
    breadcrumbs && breadcrumbs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: `${SITE_URL}${crumb.href === "/" ? "" : crumb.href}`,
          })),
        }
      : null;

  const extraSchemas = Array.isArray(structuredData)
    ? structuredData
    : structuredData
    ? [structuredData]
    : [];

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={COMPANY_INFO.name} />
      <meta name="geo.region" content="IN-OR" />
      <meta name="geo.placename" content="Bhubaneswar, Odisha" />
      <meta name="geo.position" content="20.29486;85.86178" />
      <meta name="ICBM" content="20.29486, 85.86178" />
      <meta
        name="robots"
        content={
          noindex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        }
      />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph (1200x630 Full Colour Image) */}
      <meta property="og:locale" content="en_IN" />
      <meta property="og:site_name" content={COMPANY_INFO.name} />
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={absoluteOgImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={fullTitle} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteOgImage} />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {extraSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
}
