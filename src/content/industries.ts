import type { Industry } from "./types";

export const industries = [
  {
    slug: "auto-repair",
    name: "Auto repair and body shops",
    shortDescription: "Answer comeback and insurance-claim reviews calmly, and ask every customer at pickup.",
    hero: "Your shop fixes the car. Knowtly's agents handle the reviews.",
    painPoints: [
      "A comeback can turn into a one-star review before the car is back in the bay.",
      "Collision customers often blame the shop for things the insurer controls: the estimate, a supplement waiting on approval, or a rental that runs out.",
      "Customers can't see why a repair took longer or cost more, so \"slow\" and \"overpriced\" reviews sit unanswered or get an angry reply.",
      "Happy customers drive off and forget to post. The review ask has to happen at pickup, not whenever someone remembers.",
      "Listings drift: old hours, a missing category such as auto body shop, or services like diagnostics and ADAS calibration that never got added.",
    ],
    fixes: [
      "The Request agent asks every customer after a brake job or oil change is marked done, by SMS or email, not just the ones who seemed happy.",
      "The Reply agent drafts calm, factual replies to comeback and insurance-claim reviews. It explains the process in general terms, shares no claim details, and holds negative replies for your approval.",
      "The Audit agent checks your hours, categories, services, photos and Maps ranking, then builds a fix list for you to approve.",
    ],
    featureSlugs: ["review-monitoring", "review-requests", "feedback-recovery", "maps-listing-audit", "geo-grid-rank-tracker"],
    faqs: [
      { question: "Can Knowtly help with a comeback review?", answer: "Yes. The Reply Agent drafts a reply that acknowledges the problem, says what the shop will do, and invites the customer to call. You edit and approve it before it posts." },
      { question: "A customer blamed us for an insurance delay. What would the reply say?", answer: "The draft acknowledges the frustration and explains in general terms that extra repair costs need insurer approval before work continues. It invites the customer to call and leaves out claim details. It doesn't argue with the customer or blame the insurer." },
      { question: "Will Knowtly pressure customers to change or remove a review?", answer: "No. Knowtly never threatens, pressures, or offers anything to get a review changed or removed. The FTC's consumer review rule prohibits using threats or intimidation to suppress reviews. If a review breaks Google's policies, for example one left for a different business, you can report it to Google." },
      { question: "Does Knowtly send only satisfied customers to review sites?", answer: "No. Every customer gets the same request and can still leave a public review. Google does not allow businesses to discourage negative reviews or ask only for positive ones." },
      { question: "Does it work for both mechanical repair and collision shops?", answer: "Yes. The agents are the same. Reply drafts, request timing, and listing checks adjust to whether you do mechanical repair, collision work, or both." },
    ],
    cta: "early-access",
    image: "/images/auto-repair-hero.png",
  },
  {
    slug: "home-services",
    name: "Home services",
    shortDescription: "Get a review after every job and show up across the whole area you serve.",
    hero: "Your crews finish the job. Knowtly's agents get the review.",
    painPoints: [
      "Techs finish the job and head to the next one. By the time the invoice goes out, nobody has asked for a review.",
      "You show up near the shop but not across town, where half the jobs are. Rankings change from one neighborhood to the next.",
      "A review about a missed appointment window or a surprise price sits at the top of your profile while the crew is on a roof.",
      "Listing details fall behind when you add a service, cover a new area, or change emergency or seasonal hours.",
      "Without a storefront, your Google profile is the first thing homeowners see. Gaps there cost you calls.",
    ],
    fixes: [
      "The Request agent asks every customer after an HVAC repair or plumbing call is marked complete, by SMS or email, while the visit is still fresh.",
      "The Reply agent drafts replies to no-show, pricing and workmanship reviews, then holds negative replies for your approval.",
      "The Audit agent checks service areas, categories, hours, services and Maps ranking, then lists the fixes for your approval.",
    ],
    featureSlugs: ["review-monitoring", "review-requests", "maps-listing-audit", "geo-grid-rank-tracker", "crm-webhooks"],
    faqs: [
      { question: "Can I use Knowtly across several service areas?", answer: "Yes. Geo-grid tracking checks your visibility at points across each area you serve, not just from one address." },
      { question: "We don't have a storefront. Does the Maps audit still apply?", answer: "Yes. Service-area businesses can hide their address on Google. The audit checks your service areas, categories, hours, and services instead." },
      { question: "Will the requests sound automated?", answer: "No. The Request Agent drafts a short, plain message in your business's voice. You approve the wording and timing before anything is sent." },
      { question: "Do you offer customers anything in exchange for a review?", answer: "No. Google does not allow incentivized reviews, so Knowtly asks every customer the same way and offers nothing in return." },
    ],
    cta: "early-access",
    image: "/images/home-services.png",
  },
  {
    slug: "legal",
    name: "Specialized legal",
    shortDescription: "Answer reviews without exposing client information, and keep your listing accurate.",
    hero: "Careful review work for law firms, with an attorney approving every word.",
    painPoints: [
      "Replying to a negative review can reveal confidential client information. ABA Formal Opinion 496 says an online review does not let a lawyer disclose it, even to defend the firm.",
      "Some negative reviews come from opposing parties or people who were never clients, and they need a different response.",
      "Satisfied clients rarely think about a review once the matter closes. Many would rather not post about needing a lawyer at all.",
      "Practice-area categories, office hours, and contact details on your listing fall out of date as the firm changes.",
    ],
    fixes: [
      "The Request agent prepares the same respectful ask after a consultation for every eligible customer, on the timing the firm sets.",
      "The Reply agent drafts short, neutral replies that never confirm or imply a client relationship or discuss the matter. An attorney approves negative replies before they post.",
      "The Audit agent checks practice categories, office details, hours and Maps ranking, then lists the fixes for approval.",
    ],
    featureSlugs: ["review-monitoring", "review-requests", "maps-listing-audit", "geo-grid-rank-tracker", "crm-webhooks"],
    faqs: [
      { question: "Will reply drafts reveal client information?", answer: "Reply drafts are designed to leave out case details and not to confirm that the reviewer was a client. An attorney approves every reply, and the firm stays responsible for following its state's professional conduct rules." },
      { question: "Do we approve replies before they are posted?", answer: "Yes. Nothing posts without approval. The firm controls every final response." },
      { question: "What about a review from an opposing party?", answer: "Knowtly flags it for the firm. The firm decides whether to reply, report it to the platform, or leave it alone." },
      { question: "Can Knowtly replace legal judgment?", answer: "No. It organizes reputation work and drafts next steps. The firm remains responsible for every final decision." },
    ],
    cta: "early-access",
    image: "/images/legal-office.png",
  },
  {
    slug: "clinics",
    name: "Clinics",
    shortDescription: "Healthcare support is being planned with privacy requirements in mind.",
    hero: "Knowtly is not yet available for healthcare. Tell the team about your clinic and the reputation work you need help with.",
    painPoints: ["Healthcare workflows need stronger privacy safeguards", "Patient feedback deserves a careful process", "Public listing information still needs attention"],
    fixes: ["Talk through your clinic's needs", "Help shape the healthcare roadmap", "Hear from the team when healthcare support is ready"],
    featureSlugs: [],
    faqs: [
      { question: "Can a clinic join early access today?", answer: "Not yet. Healthcare support is contact-only while Knowtly prepares the right safeguards." },
      { question: "Can I speak with the Knowtly team?", answer: "Yes. Use the contact form and select healthcare so the team has the right context." },
    ],
    cta: "contact",
    image: "/images/legal-office.png",
  },
] satisfies Industry[];

export const industryBySlug = Object.fromEntries(industries.map((industry) => [industry.slug, industry]));
