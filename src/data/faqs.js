import { COMPANY_INFO } from "./company";

/**
 * @typedef {{ q: string, a: string }} FaqItem
 * @typedef {{ id: string, label: string, sampleQuery: string }} EnquiryInfoOption
 */

/** @type {EnquiryInfoOption[]} */
export const ENQUIRY_INFO_OPTIONS = [
  {
    id: "skywork-gravity-pricing",
    label: "Skywork Gravity — Pricing, Floor Plans & Visit (Gohira Chak)",
    sampleQuery:
      "Please share 2+2 BHK duplex villa pricing, availability, and floor plans for Skywork Gravity.",
  },
  {
    id: "skywork-nilakantha-plots",
    label: "Skywork Nilakantha — Plot Sizes & Pricing (Nilakantheswar)",
    sampleQuery:
      "I would like plot availability and rate details for 30'×52' and 40'×52' plots at Skywork Nilakantha.",
  },
  {
    id: "loan-legal-docs",
    label: "ORERA, Land Title & Home Loan Assistance",
    sampleQuery:
      "Please share ORERA / clear-title documentation details and eligible bank financing options.",
  },
  {
    id: "weekend-visit",
    label: "Guided Site Visit Appointment",
    sampleQuery:
      "I would like to schedule a guided site visit with your Bhubaneswar advisory desk.",
  },
  {
    id: "custom",
    label: "Other / Write Your Own Query",
    sampleQuery: "",
  },
];

/** @type {FaqItem[]} */
export const CONTACT_FAQS = [
  {
    q: "Can I book a site visit on weekends?",
    a: "Yes. Our advisory team conducts guided site visits Monday through Sunday between 9:00 AM and 6:30 PM.",
  },
  {
    q: "Are Sky Work projects Vastu-compliant?",
    a: "Yes. Skywork Gravity duplex layouts at Gohira Chak and our Skywork Nilakantha plotting layout in Nilakantheswar follow Vastu principles for sunlight, approach, and cross-ventilation.",
  },
  {
    q: "Do you assist with bank home loans?",
    a: "Yes, we assist homebuyers with documentation and coordination for housing loans across major nationalized and private banks.",
  },
  {
    q: "Where is your registered office located?",
    a: COMPANY_INFO.address,
  },
];
