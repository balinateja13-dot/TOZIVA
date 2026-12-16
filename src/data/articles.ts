export type InsightCategory =
  | "Startup Strategy"
  | "Business Growth"
  | "Technology and AI"
  | "Financial Planning"
  | "Operations"
  | "Entrepreneurship";

export interface Article {
  slug: string;
  title: string;
  category: InsightCategory;
  excerpt: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  publishedLabel: string;
  paragraphs: string[];
}

export const articles: Article[] = [
  {
    slug: "the-idea-is-only-the-beginning",
    title: "The idea is only the beginning",
    category: "Startup Strategy",
    excerpt:
      "Move from an exciting possibility to the first evidence that it can work.",
    readingMinutes: 6,
    image: "/images/hero-gateway.webp",
    imageAlt: "Original architectural gateway artwork",
    publishedLabel: "Illustrative sample",
    paragraphs: [
      "An idea is a starting point, not a plan. The work begins when you can describe whose problem you want to solve, why it matters now and what evidence would change your mind.",
      "Start with conversations and small tests rather than a finished product. Look for repeated needs, existing workarounds and the conditions that make a solution worth adopting.",
      "The aim is not certainty. It is a clearer next decision — grounded in what you have learned, not only what you hope is true.",
    ],
  },
  {
    slug: "strategy-that-changes-the-work",
    title: "A strategy is only useful when it changes the work",
    category: "Business Growth",
    excerpt:
      "Turn direction-setting into choices, ownership and a rhythm teams can sustain.",
    readingMinutes: 5,
    image: "/images/city-skyline.webp",
    imageAlt: "Original cityscape artwork in a gold and navy palette",
    publishedLabel: "Illustrative sample",
    paragraphs: [
      "A strategy earns its place when it helps people make decisions. That means being specific about where to focus, what to stop doing and how progress will be recognized.",
      "Translate direction into a small number of choices and owners. Give each priority a near-term action, a signal that indicates progress and a regular moment to review what is changing.",
      "The strategy should be revisited as the context changes. A useful operating rhythm makes that adaptation intentional rather than reactive.",
    ],
  },
  {
    slug: "start-with-the-problem",
    title: "Start with the problem, not the technology",
    category: "Technology and AI",
    excerpt:
      "A grounded way to decide where automation and AI can create meaningful value.",
    readingMinutes: 7,
    image: "/images/venture-ecosystem.webp",
    imageAlt: "Original illustration of connected platforms and a city",
    publishedLabel: "Illustrative sample",
    paragraphs: [
      "New technology can make an existing process faster, but speed is not always the result a business needs. Begin by understanding the customer or team problem and the current cost of leaving it unsolved.",
      "Map the work, its constraints and the risks of changing it. Then compare a technology-enabled approach with simpler process or policy changes.",
      "A small, measurable pilot can reveal whether the proposed solution is useful, safe and worth operating at scale. Keep a clear owner for the outcome — not just the tool.",
    ],
  },
  {
    slug: "a-financial-model-you-can-use",
    title: "Build a financial model you can actually use",
    category: "Financial Planning",
    excerpt:
      "Replace false precision with useful assumptions, scenarios and decision points.",
    readingMinutes: 6,
    image: "/images/growth-studio.webp",
    imageAlt: "Original image representing a pathway to business growth",
    publishedLabel: "Illustrative sample",
    paragraphs: [
      "A model is a tool for thinking, not a prediction machine. Its value comes from making assumptions visible and showing how different conditions could affect decisions.",
      "Start with the handful of drivers that matter most: customer behavior, pricing, delivery cost and timing. Separate what is known from what is estimated.",
      "Use scenarios to find thresholds and questions worth answering. Update the model as evidence changes, and keep it simple enough that the team can use it in a real conversation.",
    ],
  },
  {
    slug: "the-operating-model-behind-growth",
    title: "The operating model behind sustainable growth",
    category: "Operations",
    excerpt:
      "Why clarity across people, process and decision-making matters as a business expands.",
    readingMinutes: 8,
    image: "/images/corporate-office.webp",
    imageAlt: "Original editorial illustration of a contemporary office",
    publishedLabel: "Illustrative sample",
    paragraphs: [
      "Growth adds coordination. Decisions that once happened in a conversation may now involve several teams, and informal processes can become a source of friction.",
      "An operating model makes the important relationships visible: who owns an outcome, how work moves between people and where decisions are made.",
      "The goal is not process for its own sake. Design only enough structure to help people deliver reliably, learn from the work and respond when priorities change.",
    ],
  },
  {
    slug: "five-questions-before-you-build",
    title: "Five questions to ask before you build",
    category: "Entrepreneurship",
    excerpt:
      "A simple discovery guide for pressure-testing a new product or business concept.",
    readingMinutes: 4,
    image: "/images/hero-gateway.webp",
    imageAlt: "Original image of a luminous architectural gateway",
    publishedLabel: "Illustrative sample",
    paragraphs: [
      "Before building, make the opportunity concrete. Who experiences the problem, how do they address it today and what would make a different approach valuable?",
      "Ask what evidence supports the opportunity and what you still need to learn. Consider whether the people affected can be reached and whether a small test can reduce uncertainty.",
      "Finally, define what you would do if the first signal is weak. A good discovery process makes room to adapt — or to choose a different opportunity.",
    ],
  },
];
