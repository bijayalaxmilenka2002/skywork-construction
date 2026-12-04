import { COMPANY_INFO } from "./company";

/**
 * @typedef {{ q: string, a: string }} FaqItem
 */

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
