import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { PROJECT_CATEGORY_OPTIONS, PROJECTS } from "@/data/projects";
import LightboxModal from "@/components/ui/LightboxModal";
import PortfolioSelectorHeader from "@/sections/projects/PortfolioSelectorHeader";
import ResidentialDivisionPanel from "@/sections/projects/ResidentialDivisionPanel";
import PlottingDivisionPanel from "@/sections/projects/PlottingDivisionPanel";

/**
 * Shared 2-project Portfolio Catalog with strict exclusive category filtering:
 * - "residential" -> shows ONLY Skywork Gravity (Residential)
 * - "plotting" -> shows ONLY Skywork Nilakantha (Plotting)
 * - "all" -> shows both divisions (collapsible on /projects when no category filter is active)
 */
export default function ProjectsPortfolioCatalog({
  onOpenEnquiry,
  showHeader = true,
  allowAll = false,
  initialDivision = "residential",
  syncUrl = false,
}) {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState(
    initialDivision === "plotting" || initialDivision === "all"
      ? initialDivision
      : "residential"
  );
  const [expandedPanel, setExpandedPanel] = useState(
    initialDivision === "plotting" ? "plotting" : "residential"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const menuRef = useRef(null);

  const residentialProject =
    PROJECTS.find((p) => p.division === "Residential") || PROJECTS[0];
  const plottingProject =
    PROJECTS.find((p) => p.division === "Plotting") || PROJECTS[1];

  useEffect(() => {
    const queryCat =
      typeof router.query?.category === "string"
        ? router.query.category.toLowerCase()
        : "";
    if (queryCat === "plotting" || queryCat === "residential") {
      setActiveCategory(queryCat);
      setExpandedPanel(queryCat);
    } else if (syncUrl) {
      setActiveCategory(allowAll ? "all" : "residential");
      setExpandedPanel("residential");
    }
  }, [router.query?.category, router.asPath, syncUrl, allowAll]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  const handleSelectCategory = (id) => {
    setActiveCategory(id);
    setMenuOpen(false);
    if (id === "residential" || id === "plotting") {
      setExpandedPanel(id);
    }
    if (syncUrl) {
      const nextUrl = id === "all" ? "/projects" : `/projects?category=${id}`;
      router.push(nextUrl, undefined, { shallow: true });
    }
  };

  const openPhotoLightbox = (photos, index) => {
    setLightboxImages(
      photos.map((p) => ({
        image: p.image,
        title: p.title,
        desc: p.desc,
        category: p.project,
      }))
    );
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const activeCategoryMeta = PROJECT_CATEGORY_OPTIONS.find((c) => c.id === activeCategory);
  const activeLabel = activeCategoryMeta ? activeCategoryMeta.label : "All Projects";
  const showResidential = activeCategory === "all" || activeCategory === "residential";
  const showPlotting = activeCategory === "all" || activeCategory === "plotting";

  return (
    <div className="space-y-8">
      <PortfolioSelectorHeader
        showHeader={showHeader}
        allowAll={allowAll}
        activeCategory={activeCategory}
        menuOpen={menuOpen}
        menuRef={menuRef}
        activeLabel={activeLabel}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onSelectCategory={handleSelectCategory}
      />

      <div className="space-y-5">
        {showResidential && (
          <ResidentialDivisionPanel
            isOpen={activeCategory === "residential" || expandedPanel === "residential"}
            project={residentialProject}
            onToggle={() =>
              activeCategory === "all"
                ? setExpandedPanel((prev) => (prev === "residential" ? null : "residential"))
                : null
            }
            onOpenLightbox={openPhotoLightbox}
            onOpenEnquiry={onOpenEnquiry}
          />
        )}

        {showPlotting && (
          <PlottingDivisionPanel
            isOpen={activeCategory === "plotting" || expandedPanel === "plotting"}
            project={plottingProject}
            onToggle={() =>
              activeCategory === "all"
                ? setExpandedPanel((prev) => (prev === "plotting" ? null : "plotting"))
                : null
            }
            onOpenLightbox={openPhotoLightbox}
            onOpenEnquiry={onOpenEnquiry}
          />
        )}
      </div>

      <LightboxModal
        isOpen={lightboxOpen}
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
}
