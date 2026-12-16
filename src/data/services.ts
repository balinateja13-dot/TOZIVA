import { ChartNoAxesCombined, Compass, Cpu, Layers3, UsersRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  headline: [string, string];
  description: string;
  overview: string;
  problems: string[];
  capabilities: string[];
  deliverables: string[];
  outcomes: string[];
  image: string;
  imageAlt: string;
  related: string[];
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    slug: "venture-advisory",
    number: "01",
    title: "Venture & Startup Advisory",
    shortTitle: "Venture advisory",
    shortDescription: "Turn an early idea into a focused, fundable and testable business.",
    headline: ["Venture ideas.", "Built to last."],
    description:
      "Turn an early idea into a focused, testable business with a practical path from first hypothesis to launch.",
    overview:
      "We work with founders to make the hard early choices with structure, evidence and momentum — shaping a clear opportunity, business model and go-to-market direction.",
    problems: [
      "You have an idea but need to understand whether it solves a real problem.",
      "The business model, target customer or first offer is still unclear.",
      "You need a grounded launch plan and a way to test your assumptions.",
    ],
    capabilities: [
      "Opportunity and market assessment",
      "Business model design",
      "Customer discovery and validation planning",
      "Go-to-market and launch planning",
    ],
    deliverables: [
      "Opportunity and assumptions map",
      "Business model and proposition",
      "Validation experiments and measures",
      "Practical first-stage roadmap",
    ],
    outcomes: [
      "A sharper view of the customer and opportunity",
      "Clearer decisions about what to test next",
      "A structured plan for moving toward launch",
    ],
    image: "/images/hero-gateway.webp",
    imageAlt: "Gold-lit architectural gateway suggesting a path into a new venture",
    related: ["financial-strategy", "growth-venture-studio"],
    icon: Compass,
  },
  {
    slug: "financial-strategy",
    number: "02",
    title: "Financial Strategy",
    shortTitle: "Financial strategy",
    shortDescription: "Build a clear financial picture for confident, sustainable decisions.",
    headline: ["Financial clarity.", "Confident decisions."],
    description:
      "Build a clear financial picture for confident, sustainable business decisions.",
    overview:
      "Translate ambitious plans into a practical financial model, a disciplined operating rhythm and a clear view of capital needs.",
    problems: [
      "Financial assumptions are disconnected from the operating plan.",
      "Cash flow, unit economics or funding requirements need more clarity.",
      "Leaders need useful scenarios for upcoming decisions.",
    ],
    capabilities: [
      "Financial modelling and scenarios",
      "Cash-flow and unit-economics analysis",
      "Budgeting and planning",
      "Capital-readiness support",
    ],
    deliverables: [
      "Decision-ready financial model",
      "Key assumptions and scenario view",
      "Budget and cash-flow planning",
      "Financial decision framework",
    ],
    outcomes: [
      "A clearer line of sight from strategy to numbers",
      "Better visibility of risks and options",
      "A planning rhythm teams can maintain",
    ],
    image: "/images/city-skyline.webp",
    imageAlt: "Original cityscape illustration in warm gold and navy tones",
    related: ["venture-advisory", "people-operations"],
    icon: ChartNoAxesCombined,
  },
  {
    slug: "technology-ai",
    number: "03",
    title: "Technology & AI",
    shortTitle: "Technology & AI",
    shortDescription: "Apply technology thoughtfully to make work better and businesses stronger.",
    headline: ["Technology that", "solves real problems."],
    description:
      "Apply technology thoughtfully to make work better and businesses stronger.",
    overview:
      "Identify digital opportunities, prioritize implementation and connect technology choices to clear operating outcomes.",
    problems: [
      "Digital initiatives are not tied to business priorities.",
      "You are unsure where automation or AI can add real value.",
      "The organization needs a practical technology roadmap.",
    ],
    capabilities: [
      "Digital opportunity mapping",
      "AI adoption and use-case design",
      "Technology roadmap and prioritization",
      "Implementation and change planning",
    ],
    deliverables: [
      "Technology opportunity assessment",
      "Use-case and value-priority map",
      "Practical roadmap and decision points",
      "Responsible adoption and rollout plan",
    ],
    outcomes: [
      "Technology effort connected to the work that matters",
      "A grounded view of AI opportunities and limits",
      "Clearer implementation ownership",
    ],
    image: "/images/venture-ecosystem.webp",
    imageAlt: "Original illustration of a connected business ecosystem",
    related: ["people-operations", "growth-venture-studio"],
    icon: Cpu,
  },
  {
    slug: "people-operations",
    number: "04",
    title: "People & Operations",
    shortTitle: "People & operations",
    shortDescription: "Create the operating foundations that help people do their best work.",
    headline: ["Stronger operations.", "Better work."],
    description:
      "Create the operating foundations that help people do their best work.",
    overview:
      "Make the way work gets done more intentional through clear roles, workable processes and thoughtful accountability.",
    problems: [
      "The organization has outgrown informal processes.",
      "Decision rights and responsibilities are hard to navigate.",
      "Teams need operating practices that support consistent delivery.",
    ],
    capabilities: [
      "Operating-model design",
      "Process and workflow improvement",
      "Team and role clarity",
      "Change and implementation support",
    ],
    deliverables: [
      "Current-state operating assessment",
      "Role, responsibility and decision map",
      "Process improvements and handoffs",
      "Change plan and operating cadence",
    ],
    outcomes: [
      "More clarity about how work moves",
      "Better alignment between roles and priorities",
      "A stronger foundation for sustainable growth",
    ],
    image: "/images/corporate-office.webp",
    imageAlt: "Original architectural office illustration at golden hour",
    related: ["technology-ai", "financial-strategy"],
    icon: UsersRound,
  },
  {
    slug: "growth-venture-studio",
    number: "05",
    title: "Growth & Venture Studio",
    shortTitle: "Growth & venture studio",
    shortDescription: "Move from opportunity to a venture with a path to lasting growth.",
    headline: ["Build a venture.", "Grow with intention."],
    description:
      "Move from opportunity to a venture with a path to lasting growth.",
    overview:
      "A hands-on partnership for exploring, shaping and building new ventures — from the first customer problem to a repeatable model.",
    problems: [
      "A new opportunity needs to be validated before significant investment.",
      "A promising business needs a clearer growth path.",
      "The team needs venture-building capability alongside advice.",
    ],
    capabilities: [
      "Opportunity discovery and validation",
      "Concept and proposition design",
      "Venture planning and launch support",
      "Growth strategy and operating cadence",
    ],
    deliverables: [
      "Venture opportunity thesis",
      "Tested business model and proposition",
      "Build and launch roadmap",
      "Growth priorities and measures",
    ],
    outcomes: [
      "A more evidence-led venture direction",
      "A clear set of near-term build priorities",
      "Capabilities that can support the next stage",
    ],
    image: "/images/growth-studio.webp",
    imageAlt: "A luminous pathway connecting architecture and a business ecosystem",
    related: ["venture-advisory", "technology-ai"],
    icon: Layers3,
  },
];

export const servicePath = (slug: string) => `/services/${slug}`;
