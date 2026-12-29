import biyeco from "@/assets/biyeco.jpg.asset.json";
import debati from "@/assets/debati-group.jpg.asset.json";
import helpingHands from "@/assets/join-helping-hands.jpg.asset.json";
import vision from "@/assets/vision-acquisitions.jpg.asset.json";

export const contact = {
  founder: "Saikat Sarkar",
  role: "Founder and Project Coordinator",
  email: "contact@techgear.in.net",
  phone: "+91 90073 20194",
  whatsapp: "https://wa.me/919007320194",
  linkedin: "https://www.linkedin.com/in/saikat-sarkar-53651b283",
  location: "Kolkata, West Bengal, India",
};

export type CaseStudy = {
  slug: string;
  name: string;
  sector: string;
  scope: string;
  did: string[];
  outcome: string[];
  headline: string;
  url: string;
  image: string;
  pdf: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "vision-acquisitions",
    name: "Vision Acquisitions",
    sector: "Real estate investment lending · Denver, USA",
    scope: "Website, keyword research, content, competitor analysis, tracking",
    did: [
      "Advised a fast, information-led site instead of the requested animation.",
      "Refined content for investor search terms and tracked enquiries.",
    ],
    headline: "5.6% average search CTR",
    outcome: ["Approved without revisions", "All pages indexed", "5.6% avg. search CTR (Dec 2026)"],
    url: "visionacquisitions.com",
    image: vision.url,
    pdf: "/downloads/vision-acquisitions-case-study.pdf",
  },
  {
    slug: "debati-group",
    name: "Debati Group Real Estate",
    sector: "Rental income property investment · Dubai, UAE",
    scope: "Business website",
    did: [
      "Built the homepage around the client's investment offer.",
      "Kept two actions prominent: schedule a meeting and enquire now.",
    ],
    headline: "Approved first time",
    outcome: ["Approved without revisions"],
    url: "debatigrouprealestate.ae",
    image: debati.url,
    pdf: "/downloads/debati-group-case-study.pdf",
  },
  {
    slug: "biyeco",
    name: "BiyeCo",
    sector: "Matrimony and wedding services",
    scope: "Bilingual web platform (English and Bengali) and mobile app",
    did: [
      "Built member login, plans and vendor sections.",
      "Positioned the brand on verified profiles, family values and privacy.",
    ],
    headline: "Platform + mobile app",
    outcome: ["Approved after 2 revisions"],
    url: "biyeco.com",
    image: biyeco.url,
    pdf: "/downloads/biyeco-case-study.pdf",
  },
  {
    slug: "join-helping-hands",
    name: "Join Helping Hands",
    sector: "Insurance and mutual funds · Retirement planning",
    scope: "Landing pages, funnel, tracking, social accounts",
    did: [
      "Wrote two landing pages around the audience's retirement questions.",
      "Connected social and ads to enquiry and follow-up, with tracking at each step.",
    ],
    headline: "Full lead funnel, tracked",
    outcome: ["Approved after 1 revision"],
    url: "joinhelpinghands.com",
    image: helpingHands.url,
    pdf: "/downloads/join-helping-hands-case-study.pdf",
  },
];
