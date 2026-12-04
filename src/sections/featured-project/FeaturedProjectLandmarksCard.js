import {
  ArrowRight,
  Building2,
  Calendar,
  Car,
  Download,
  GraduationCap,
  MapPin,
  Route,
  ShoppingBag,
  Train,
} from "lucide-react";
import ActionButton from "@/components/ui/ActionButton";

const ICON_MAP = {
  road: Car,
  shopping: ShoppingBag,
  building: Building2,
  train: Train,
  school: GraduationCap,
};

export default function FeaturedProjectLandmarksCard({
  project,
  onOpenEnquiry,
  onOpenBrochure,
}) {
  return (
    <div className="lg:col-span-5">
      <div className="bg-white rounded-[12px] p-6 border border-line shadow-soft flex flex-col justify-between h-full space-y-5">
        <div>
          <div className="flex items-center justify-between border-b border-line pb-3.5">
            <h3 className="font-display text-xl font-semibold text-navy flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold" />
              <span>Key Landmarks</span>
            </h3>
            <span className="text-xs font-semibold text-navy-700">
              {project.builtUpArea.split("(")[0].trim()}
            </span>
          </div>

          <ul className="divide-y divide-line mt-1">
            {project.landmarks.map((lm) => {
              const Icon = ICON_MAP[lm.icon] || Route;
              return (
                <li
                  key={lm.name}
                  data-ce-landmark
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-full bg-sand text-navy-700 border border-line flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-medium text-ink truncate">
                      {lm.name}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-navy bg-sand px-3 py-1 rounded-pill border border-line shrink-0 tabular-nums">
                    {lm.display}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="pt-2 space-y-3">
          <ActionButton
            onClick={() => onOpenEnquiry(project.name)}
            size="lg"
            className="w-full py-3.5 px-6"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Skywork Gravity Visit</span>
          </ActionButton>

          <div className="grid grid-cols-2 gap-3">
            <ActionButton
              variant="outline"
              size="sm"
              onClick={onOpenBrochure}
              className="py-2.5 px-3"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Brochure PDF</span>
            </ActionButton>
            <ActionButton
              variant="gold-outline"
              size="sm"
              href="/projects/skywork-gravity"
              className="py-2.5 px-3"
            >
              <span>Full Details</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold" />
            </ActionButton>
          </div>
        </div>
      </div>
    </div>
  );
}
