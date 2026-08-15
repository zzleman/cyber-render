export type NavItem = {
  key:
    | "services"
    | "systems"
    | "pricing"
    | "software"
    | "how"
    | "cases"
    | "faq"
    | "contact";
  href: string;
};

/** Slugs stay identical across locales; only the labels are translated. */
export const mainNav: NavItem[] = [
  { key: "services", href: "/services" },
  { key: "systems", href: "/#systems" },
  { key: "pricing", href: "/pricing" },
  { key: "software", href: "/software" },
  { key: "how", href: "/#how" },
  { key: "cases", href: "/case-studies" },
  { key: "faq", href: "/faq" },
  { key: "contact", href: "/contact" },
];

export const anchors = {
  about: "about",
  services: "services",
  hardware: "hardware",
  systems: "systems",
  software: "software",
  pricing: "pricing",
  calculator: "calculator",
  how: "how",
  advantages: "advantages",
  beforeAfter: "before-after",
  testimonials: "testimonials",
  cases: "cases",
  faq: "faq",
  freeTest: "free-test",
  contact: "contact",
} as const;
