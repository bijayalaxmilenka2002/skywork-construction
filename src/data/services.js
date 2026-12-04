/**
 * @typedef {{
 *   id: string,
 *   title: string,
 *   proof: string,
 *   icon: string
 * }} WhySkyWorkItem
 *
 * @typedef {{
 *   step: string,
 *   title: string,
 *   desc: string,
 *   icon: string
 * }} BuyingTimelineStep
 */

/** @type {WhySkyWorkItem[]} */
export const WHY_SKY_WORK = [
  {
    id: "pricing",
    title: "Transparent pricing",
    proof:
      "Every buyer receives an itemized cost schedule upfront with zero hidden escalation charges.",
    icon: "ShieldCheck",
  },
  {
    id: "locations",
    title: "Prime locations",
    proof:
      "Developments positioned in Gohira Chak along NH-16 and Nilakantheswar near Infocity-2 for daily connectivity.",
    icon: "MapPin",
  },
  {
    id: "delivery",
    title: "Timely delivery",
    proof:
      "Disciplined milestone scheduling and on-site engineering supervision keep handover timelines predictable.",
    icon: "Clock",
  },
  {
    id: "assistance",
    title: "Personal assistance",
    proof:
      "A single dedicated advisor walks with you from your first site visit through loan coordination and key handover.",
    icon: "UserCheck",
  },
];

/** @type {BuyingTimelineStep[]} */
export const BUYING_TIMELINE = [
  {
    step: "01",
    title: "Site visit",
    desc: "Walk the neighbourhood, inspect orientation, and experience natural light in person.",
    icon: "Compass",
  },
  {
    step: "02",
    title: "Selection",
    desc: "Compare duplex layouts, Vastu facing, and plot positioning that fit your family.",
    icon: "Layers",
  },
  {
    step: "03",
    title: "Booking",
    desc: "Review clear title records, transparent pricing breakdown, and formalize allotment.",
    icon: "FileCheck",
  },
  {
    step: "04",
    title: "Construction updates",
    desc: "Receive dated photo milestones and structural inspection updates at every stage.",
    icon: "HardHat",
  },
  {
    step: "05",
    title: "Handover",
    desc: "Complete your final quality walkthrough and receive keys with full documentation.",
    icon: "KeyRound",
  },
];
