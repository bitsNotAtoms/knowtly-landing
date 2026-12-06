export type FeatureStatus = "launch";
export type ToolStatus = "live" | "soon";
export type Niche =
  | "auto-repair"
  | "body-shop"
  | "home-services"
  | "legal"
  | "healthcare"
  | "clinics"
  | "other";

export type LeadType = "waitlist" | "audit_request" | "contact";

export type Faq = { question: string; answer: string };

export type Feature = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  status: FeatureStatus;
  benefits: string[];
};

export type Industry = {
  slug: "auto-repair" | "home-services" | "legal" | "clinics";
  name: string;
  shortDescription: string;
  hero: string;
  painPoints: string[];
  fixes: string[];
  featureSlugs: string[];
  faqs: Faq[];
  cta: "early-access" | "contact";
  image: string;
};

export type Tool = {
  slug: string;
  name: string;
  description: string;
  status: ToolStatus;
  category: string;
};

export type Pricing = {
  free: { name: string; price: string; detail: string; includes: string[] };
  paid: {
    monthlyFirstLocation: number;
    annualFirstLocationMonthlyEquivalent: number;
    locationsTwoToTen: number;
    locationsElevenPlus: number;
    smsCreditsPrice: number;
    smsCreditsAmount: number;
    smsPerLocation: number;
    geoGridKeywordsPerLocation: number;
    fairUse: string;
  };
  foundingPrice: string;
};

export type CompetitorFact = {
  label: string;
  knowtly: string;
  competitor: string;
  sourceUrl: string;
  lastVerified: string;
  verified: boolean;
};

export type Competitor = {
  slug: string;
  name: string;
  summary: string;
  facts: CompetitorFact[];
};
