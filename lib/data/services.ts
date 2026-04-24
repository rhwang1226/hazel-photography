export type Service = {
  id: string;
  title: string;
  blurb: string;
  startingAt: string;
  duration: string;
  includes: string[];
};

export const services: Service[] = [
  {
    id: "headshots",
    title: "Headshots",
    blurb:
      "Modern, editorial headshots for founders, creatives, and teams who want to look unmistakably themselves.",
    startingAt: "$280",
    duration: "60 minutes",
    includes: [
      "Pre-session styling guide",
      "Two backdrop looks",
      "15 fully retouched images",
      "72-hour gallery delivery",
    ],
  },
  {
    id: "graduation",
    title: "Graduation",
    blurb:
      "Celebrate the milestone with portraits that actually feel like you — cap, gown, and all the light in between.",
    startingAt: "$340",
    duration: "90 minutes",
    includes: [
      "Two campus locations",
      "One outfit + regalia",
      "25 retouched images",
      "Printable high-res files",
    ],
  },
  {
    id: "events",
    title: "Events",
    blurb:
      "Weddings, launches, dinners, celebrations. Candid coverage with a quiet, observant eye.",
    startingAt: "$1,200",
    duration: "4-hour minimum",
    includes: [
      "Dedicated second shooter option",
      "Full edited gallery",
      "Sneak-peek set in 48 hours",
      "Print release",
    ],
  },
  {
    id: "editorial",
    title: "Editorial",
    blurb:
      "Brand stories, lookbooks, and editorial features. Concept-driven work, delivered collaboratively.",
    startingAt: "$1,800",
    duration: "Half / full day",
    includes: [
      "Concept & mood boarding",
      "On-set art direction",
      "Licensed usage package",
      "Select raw files available",
    ],
  },
];

export const process = [
  {
    step: "01",
    title: "Inquiry",
    description:
      "Share your story, your timing, and what you want to remember. Every session starts with a conversation.",
  },
  {
    step: "02",
    title: "Consultation",
    description:
      "We refine the concept together — locations, wardrobe, mood — so the session feels considered, never rushed.",
  },
  {
    step: "03",
    title: "Session",
    description:
      "The day itself. Calm direction, honest light, and just enough room for the unexpected to happen.",
  },
  {
    step: "04",
    title: "Delivery",
    description:
      "A private online gallery within seven days, plus print-ready files and a curated social-ready set.",
  },
];
