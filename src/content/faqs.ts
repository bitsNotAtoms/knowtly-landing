import { formatPrice, indiaPricing, pricing } from "./pricing";
import type { Faq } from "./types";
import type { Currency } from "@/lib/currency";

const { paid } = pricing;

export const homeFaqs: Faq[] = [
  { question: "Is Knowtly live today?", answer: "Knowtly is in early access. The free audit works today, and you can join early access while the rest of the product is prepared for launch." },
  { question: "What is agentic reputation management?", answer: "AI agents handle repeat work for your reviews and local SEO instead of only showing alerts. They request and reply to reviews, keep your Google profile current, track Maps rank and build a fix plan, with owner approval for negative replies, profile edits and posts." },
  { question: "Do the agents act without my approval?", answer: "The business sets the voice, timing and controls. Positive review replies can post automatically in that approved voice; negative public replies, private complaint responses, Google Business Profile edits and Google posts need the owner's approval before they go live or are sent." },
  { question: "What does the free audit cover?", answer: "It scores your reputation and local SEO out of 100, compares you with three nearby businesses and gives you a ranked fix plan. It uses public information only, so you don't need to connect anything." },
  { question: "Does feedback recovery block public reviews?", answer: "No. Every customer can still leave a public review. Feedback recovery helps you respond to concerns directly." },
];

export const pricingFaqs: Faq[] = [
  { question: "What is included in early access?", answer: "Early access includes every feature marked launch, subject to the listed fair-use caps for paid locations." },
  { question: "How does annual billing work?", answer: `Annual billing charges each location for a full year. The first location uses the $${paid.annualFirstLocationMonthlyEquivalent} monthly equivalent, billed annually.` },
  { question: "How are additional locations priced?", answer: `Locations 2-10 cost $${paid.locationsTwoToTen} each per month. Locations 11 and later cost $${paid.locationsElevenPlus} each per month. These tiers are progressive.` },
  { question: "Can I cancel?", answer: "Monthly plans are month to month. Annual billing is paid for the year in advance." },
];

export function pricingFaqsForCurrency(currency: Currency): Faq[] {
  if (currency === "USD") return pricingFaqs;
  return pricingFaqs.map((faq, index) => ({ ...faq, answer: index === 1
    ? `Annual billing is ${formatPrice(indiaPricing.annualPerLocation, "INR")} per location per year, 12 months for the price of 10, paid in advance.`
    : index === 2 ? `Every location costs ${formatPrice(indiaPricing.monthlyPerLocation, "INR")} a month. There are no tiers.` : faq.answer }));
}
