export const site = {
  name: "TOZIVA Group",
  tagline: "BUILD. ADVISE. SOLVE. SCALE.",
  philosophy: "Strategic thinking. Practical execution.",
  description:
    "TOZIVA Group helps founders and businesses transform ideas into structured, scalable and sustainable ventures.",
  contactEmail: import.meta.env.VITE_PUBLIC_CONTACT_EMAIL?.trim() || "",
  socialLinks: [
    { label: "LinkedIn", href: import.meta.env.VITE_LINKEDIN_URL?.trim() || "" },
    { label: "Instagram", href: import.meta.env.VITE_INSTAGRAM_URL?.trim() || "" },
  ].filter(link => link.href),
  leadershipProfiles: [] as Array<{
    name: string;
    title: string;
    biography: string;
    image?: string;
  }>,
};

export const coreValues = [
  {
    name: "Integrity",
    detail: "Be clear about what we know, what we do not and what the work requires.",
  },
  {
    name: "Innovation",
    detail: "Stay curious and find thoughtful ways to make an idea more useful.",
  },
  {
    name: "Accountability",
    detail: "Take responsibility for decisions, commitments and follow-through.",
  },
  {
    name: "Collaboration",
    detail: "Work with people and perspectives across the business.",
  },
  {
    name: "Sustainable growth",
    detail: "Build progress that can be supported over the long term.",
  },
];

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "Venture Studio", to: "/venture-studio" },
  { label: "Insights", to: "/insights" },
  { label: "Contact", to: "/contact" },
];
