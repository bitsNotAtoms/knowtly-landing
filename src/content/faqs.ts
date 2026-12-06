import { pricing } from "./pricing";
import type { Faq } from "./types";

const { paid } = pricing;

export const homeFaqs: Faq[] = [
  { question: "Is Knowtly live today?", answer: "Knowtly is in early access. The team is collecting interest and free-audit requests while the product is prepared for launch." },
  { question: "What is agentic reputation management?", answer: "Agentic reputation management means AI agents handle repeat reputation work instead of only showing alerts. They monitor, prepare the next action, and bring it to the owner for approval." },
  { question: "Do the agents act without my approval?", answer: "The business sets the voice, timing and controls. Positive review replies can post automatically in that approved voice; negative public replies, private complaint responses and listing changes stay with the owner for approval." },
  { question: "What does the free audit cover?", answer: "It reviews your public reviews and key Maps listing details, then identifies practical next steps." },
  { question: "Does feedback recovery block public reviews?", answer: "No. Every customer can still leave a public review. Feedback recovery helps you respond to concerns directly." },
];

export const pricingFaqs: Faq[] = [
  { question: "What is included in early access?", answer: "Early access includes every feature marked launch, subject to the listed fair-use caps for paid locations." },
  { question: "How does annual billing work?", answer: `Annual billing charges each location for a full year. The first location uses the $${paid.annualFirstLocationMonthlyEquivalent} monthly equivalent, billed annually.` },
  { question: "How are additional locations priced?", answer: `Locations 2-10 cost $${paid.locationsTwoToTen} each per month. Locations 11 and later cost $${paid.locationsElevenPlus} each per month. These tiers are progressive.` },
  { question: "Can I cancel?", answer: "Monthly plans are month to month. Annual billing is paid for the year in advance." },
];
