export const site = {
  name: "Hazel Tao",
  role: "Photographer",
  tagline: "Quiet moments, boldly remembered.",
  location: "Ann Arbor, Michigan",
  email: "hazeltao@umich.edu",
  phone: "+1 (504) 872-4047",
  instagram: "@hazelltao",
  instagramUrl: "https://instagram.com/hazelltao",
  nav: [
    { label: "Work", href: "/portfolio" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
