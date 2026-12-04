import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ProjectSpecsAndPlans({ project }) {
  const [activeFloorPlan, setActiveFloorPlan] = useState(0);

  return (
    <>
      {project.floorPlans && project.floorPlans.length > 0 && (
        <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-navy">Floor Plans</h2>
            <div className="flex flex-wrap gap-1.5">
              {project.floorPlans.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveFloorPlan(idx)}
                  className={`px-4 py-1.5 rounded-pill text-xs font-semibold transition-colors ${
                    activeFloorPlan === idx
                      ? "bg-navy text-white"
                      : "bg-sand text-ink border border-line hover:border-navy"
                  }`}
                >
                  Level {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {project.floorPlans[activeFloorPlan] && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-navy">
                {project.floorPlans[activeFloorPlan].title}
              </h3>
              {project.floorPlans[activeFloorPlan].image && (
                <div className="rounded-card overflow-hidden border border-line bg-white p-2">
                  <img
                    src={project.floorPlans[activeFloorPlan].image}
                    alt={project.floorPlans[activeFloorPlan].title}
                    loading="lazy"
                    className="w-full max-h-96 object-contain mx-auto"
                  />
                </div>
              )}
              <p className="text-sm text-muted leading-relaxed">
                {project.floorPlans[activeFloorPlan].description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.floorPlans[activeFloorPlan].specs.map((sp, i) => (
                  <span
                    key={i}
                    className="text-xs font-medium bg-sand text-navy border border-line px-3 py-1 rounded-pill"
                  >
                    {sp}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {project.amenities && (
        <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-4">
          <h2 className="font-display text-2xl font-semibold text-navy">Amenities</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {project.amenities.map((a, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 p-3 rounded-card bg-sand border border-line text-xs sm:text-sm font-medium text-ink"
              >
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                <span>{a.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {project.specs && (
        <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-4">
          <h2 className="font-display text-2xl font-semibold text-navy">Specifications</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(project.specs).map(([k, v]) => (
              <div key={k} className="p-4 rounded-card bg-sand border border-line space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-navy-700">
                  {k.replace(/([A-Z])/g, " $1")}
                </span>
                <p className="text-xs text-muted leading-relaxed">{v}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {project.locationAdvantages && (
        <div className="bg-white p-6 sm:p-8 rounded-card border border-line shadow-soft space-y-4">
          <h2 className="font-display text-2xl font-semibold text-navy">Nearby Landmarks</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-xs sm:text-sm">
              <thead className="bg-sand border-y border-line text-navy uppercase text-[11px] font-bold">
                <tr>
                  <th className="py-3 px-3">Landmark</th>
                  <th className="py-3 px-3">Distance</th>
                  <th className="py-3 px-3">Travel Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {project.locationAdvantages.map((item, idx) => (
                  <tr key={idx}>
                    <td className="py-3 px-3 font-medium text-ink">{item.place}</td>
                    <td className="py-3 px-3 font-bold text-navy">{item.distance}</td>
                    <td className="py-3 px-3 text-muted">{item.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
