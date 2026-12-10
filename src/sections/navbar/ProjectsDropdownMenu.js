import Link from "next/link";
import { Building2, Map as MapIcon } from "lucide-react";
import { PROJECT_CATEGORY_NAV } from "@/data/navigation";

const PROJECT_ICON_MAP = {
  building: Building2,
  map: MapIcon,
};

export default function ProjectsDropdownMenu({ onClose }) {
  return (
    <div className="absolute left-0 top-full pt-2.5 w-64">
      <div className="bg-navy rounded-card border border-white/15 shadow-lift p-1.5 space-y-1">
        {PROJECT_CATEGORY_NAV.map((sub) => {
          const Icon = PROJECT_ICON_MAP[sub.icon] || Building2;
          return (
            <Link
              key={sub.href}
              href={sub.href}
              onClick={onClose}
              className="flex items-start gap-3 p-2.5 rounded-card hover:bg-white/10 transition-colors group"
            >
              <span className="w-8 h-8 rounded-card bg-white/10 text-gold flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-white group-hover:text-gold transition-colors">
                  {sub.label}
                </span>
                <span className="block text-[11px] text-white/65 truncate">
                  {sub.desc}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
