export interface Industry {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  focus: string[];
}

export const industries: Industry[] = [
  {
    title: "Technology & Software",
    description:
      "Shape product opportunities, operating models and growth decisions in fast-changing digital markets.",
    image: "/images/venture-ecosystem.webp",
    imageAlt: "Original abstract illustration of a connected network and city",
    focus: ["Product and market fit", "AI and digital adoption", "Sustainable growth"],
  },
  {
    title: "Healthcare & Life Sciences",
    description:
      "Explore service and venture opportunities with attention to adoption, systems and the people they serve.",
    image: "/images/corporate-office.webp",
    imageAlt: "Original architectural illustration used as an editorial industry image",
    focus: ["Service and business design", "Technology enablement", "Operating readiness"],
  },
  {
    title: "Education & EdTech",
    description:
      "Build and improve learning offers through clear user needs, practical delivery and thoughtful technology.",
    image: "/images/city-skyline.webp",
    imageAlt: "Original gold-lit city illustration used as an editorial industry image",
    focus: ["Learning offer design", "Digital experience", "Venture validation"],
  },
  {
    title: "Retail & E-commerce",
    description:
      "Connect customer insight, operational priorities and digital channels to a coherent plan for growth.",
    image: "/images/hero-gateway.webp",
    imageAlt: "Original illustration of an architectural gateway",
    focus: ["Customer proposition", "Digital commerce", "Financial planning"],
  },
  {
    title: "Professional Services",
    description:
      "Clarify differentiated offers, strengthen delivery operations and make room for sustainable expansion.",
    image: "/images/growth-studio.webp",
    imageAlt: "Original illustration of a path toward a new business horizon",
    focus: ["Offer and pricing strategy", "Operating model", "Growth planning"],
  },
  {
    title: "Emerging Businesses",
    description:
      "Find a viable next step for new ideas, early-stage ventures and businesses entering a new phase.",
    image: "/images/venture-ecosystem.webp",
    imageAlt: "Original abstract illustration of a business ecosystem",
    focus: ["Market discovery", "Business model development", "Launch and scale"],
  },
];
