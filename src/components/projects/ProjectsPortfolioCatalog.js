import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { PROJECT_CATEGORY_OPTIONS, PROJECTS } from "@/data/projects";
import LightboxModal from "@/components/ui/LightboxModal";
import PortfolioSelectorHeader from "@/sections/projects/PortfolioSelectorHeader";
import ResidentialDivisionPanel from "@/sections/projects/ResidentialDivisionPanel";
import PlottingDivisionPanel from "@/sections/projects/PlottingDivisionPanel";

/**
 * Shared 2-project Portfolio Catalog in Dropdown Design Style:
 * 1) Residential: Skywork Gravity (with all 6 ZIP architectural photos + direct project details).
 * 2) Plotting: Skywork Nilakantha in Nilakantheswar, Near Infocity-2.
 */
export default function ProjectsPortfolioCatalog({
  onOpenEnquiry,
  showHeader = true,
  initialDivision = "residential",
}) {
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState(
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
      setOpenDropdown(queryCat);
    } else if (typeof window !== "undefined" && window.location.hash === "#plotting") {
      setOpenDropdown("plotting");
    }
  }, [router.query?.category, router.asPath]);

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

  const handleToggleDivision = (id) => {
    setOpenDropdown((prev) => (prev === id ? null : id));
  };

  const handleSelectFromMenu = (id) => {
    setOpenDropdown(id);
    setMenuOpen(false);
    if (typeof window !== "undefined") {
      const target = document.getElementById(`project-dropdown-${id}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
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

  const activeCategoryMeta =
    PROJECT_CATEGORY_OPTIONS.find((c) => c.id === openDropdown) || PROJECT_CATEGORY_OPTIONS[0];

  return (
    <div className="space-y-8">
      <PortfolioSelectorHeader
        showHeader={showHeader}
        openDropdown={openDropdown}
        menuOpen={menuOpen}
        menuRef={menuRef}
        activeCategoryMeta={activeCategoryMeta}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onSelectCategory={handleSelectFromMenu}
      />

      <div className="space-y-5">
        <ResidentialDivisionPanel
          isOpen={openDropdown === "residential"}
          project={residentialProject}
          onToggle={() => handleToggleDivision("residential")}
          onOpenLightbox={openPhotoLightbox}
          onOpenEnquiry={onOpenEnquiry}
        />

        <PlottingDivisionPanel
          isOpen={openDropdown === "plotting"}
          project={plottingProject}
          onToggle={() => handleToggleDivision("plotting")}
          onOpenLightbox={openPhotoLightbox}
          onOpenEnquiry={onOpenEnquiry}
        />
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
