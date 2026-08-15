export const site = {
  name: "Cyber Render",
  shortName: "CyberRender",
  url: "https://cyber-render.com",
  phone: "+994 50 775 54 20",
  phoneHref: "+994507755420",
  whatsapp: "https://wa.me/994507755420",
  email: "support@cyberrender.com",
  addressLine: "6 Üzeyir Hacıbəyov",
  addressMap:
    "https://www.google.com/maps/search/?api=1&query=6+Uzeyir+Hajibeyov+Baku+Azerbaijan",
  social: {
    instagram: "https://www.instagram.com/cyberrender.az/",
    behance: "https://www.behance.net/",
    facebook: "https://www.facebook.com/",
  },
  foundedYear: 2023,
} as const;

/** Section anchors on the home page; labels live in the message catalogue. */
export const navSections = [
  "services",
  "systems",
  "pricing",
  "software",
  "how",
  "cases",
  "faq",
  "contact",
] as const;

export type NavSection = (typeof navSections)[number];

export const sectionAnchors: Record<NavSection, string> = {
  services: "xidmetler",
  systems: "sistemler",
  pricing: "tarifler",
  software: "proqramlar",
  how: "nece-isleyir",
  cases: "case-studies",
  faq: "faq",
  contact: "elaqe",
};
