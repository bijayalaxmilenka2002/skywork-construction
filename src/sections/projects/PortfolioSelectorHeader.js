import { ChevronDown } from "lucide-react";
import { PROJECT_CATEGORY_OPTIONS } from "@/data/projects";
import SectionHeader from "@/components/ui/SectionHeader";

export default function PortfolioSelectorHeader({
  showHeader,
  openDropdown,
  menuOpen,
  menuRef,
  activeCategoryMeta,
  onToggleMenu,
  onSelectCategory,
}) {
  return (
    <div
      data-lift-up
      className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-line pb-6"
    >
      {showHeader ? (
        <SectionHeader
          eyebrow="Portfolio"
          title="Our 2 Signature Projects"
          description="Choose between our 16 G+1 duplex villas at Skywork Gravity in Gohira Chak or our 18 residential plots at Skywork Nilakantha in Nilakantheswar."
          className="max-w-2xl"
        />
      ) : (
        <div className="space-y-1">
          <span className="eyebrow text-navy-700 block">Choose Category</span>
          <p className="text-sm text-muted">
            Select Residential (Skywork Gravity) or Plotting (Skywork Nilakantha — Nilakantheswar).
          </p>
        </div>
      )}

      <div ref={menuRef} className="relative w-full sm:w-auto self-start lg:self-auto z-20">
        <button
          type="button"
          onClick={onToggleMenu}
          aria-haspopup="listbox"
          aria-expanded={menuOpen}
          className="w-full sm:w-auto sm:min-w-[240px] bg-white border border-line hover:border-navy rounded-card px-4 py-3 shadow-soft flex items-center justify-between gap-4 text-left transition-colors"
        >
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Project Category
            </span>
            <span className="font-display text-base font-bold text-navy">
              {activeCategoryMeta.label}
            </span>
          </div>
          <span
            className={`w-8 h-8 rounded-full bg-sand border border-line flex items-center justify-center text-navy transition-transform duration-300 ${
              menuOpen ? "rotate-180 bg-navy text-white border-navy" : ""
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </button>

        {menuOpen && (
          <div
            role="listbox"
            aria-label="Project categories"
            className="absolute left-0 lg:left-auto lg:right-0 mt-2 w-full sm:w-72 bg-white rounded-card border border-line shadow-lift overflow-hidden p-1.5 space-y-1"
          >
            {PROJECT_CATEGORY_OPTIONS.map((opt) => {
              const selected = openDropdown === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => onSelectCategory(opt.id)}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-card text-left transition-colors ${
                    selected ? "bg-navy text-white" : "hover:bg-sand text-ink"
                  }`}
                >
                  <img
                    src={opt.thumb}
                    alt={opt.label}
                    width={48}
                    height={36}
                    className="w-12 h-9 rounded-[6px] object-cover shrink-0 border border-line/40"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="block text-xs font-bold">{opt.label}</span>
                    <span
                      className={`block text-[10px] truncate ${
                        selected ? "text-white/75" : "text-muted"
                      }`}
                    >
                      {opt.badge}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
