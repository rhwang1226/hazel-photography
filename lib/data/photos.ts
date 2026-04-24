export type PhotoCategory =
  | "headshots"
  | "graduation"
  | "events"
  | "portrait"
  | "editorial";

export type Photo = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: PhotoCategory;
  featured?: boolean;
};

export const categoryLabels: Record<PhotoCategory, string> = {
  headshots: "Headshots",
  graduation: "Graduation",
  events: "Events",
  portrait: "Portrait",
  editorial: "Editorial",
};

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos: Photo[] = [
  // Headshots
  {
    id: "h1",
    src: u("1544005313-94ddf0286df2"),
    alt: "Warm studio headshot of a woman smiling softly",
    width: 800,
    height: 1000,
    category: "headshots",
    featured: true,
  },
  {
    id: "h2",
    src: u("1507003211169-0a1dd7228f2d"),
    alt: "Professional headshot of a man in neutral light",
    width: 800,
    height: 1000,
    category: "headshots",
  },
  {
    id: "h3",
    src: u("1573496359142-b8d87734a5a2"),
    alt: "Corporate headshot with soft window light",
    width: 800,
    height: 1000,
    category: "headshots",
  },
  {
    id: "h4",
    src: u("1438761681033-6461ffad8d80"),
    alt: "Natural-light portrait against a cream wall",
    width: 800,
    height: 1000,
    category: "headshots",
  },
  {
    id: "h5",
    src: u("1580489944761-15a19d654956"),
    alt: "Confident studio headshot",
    width: 800,
    height: 1000,
    category: "headshots",
  },
  {
    id: "h6",
    src: u("1492633423870-43d1cd2775eb"),
    alt: "Relaxed outdoor headshot at golden hour",
    width: 800,
    height: 1000,
    category: "headshots",
  },

  // Graduation
  {
    id: "g1",
    src: u("1523240795612-9a054b0db644"),
    alt: "Graduate holding diploma with warm smile",
    width: 800,
    height: 1000,
    category: "graduation",
    featured: true,
  },
  {
    id: "g2",
    src: u("1627556704302-624286467c65"),
    alt: "Graduation cap toss against blue sky",
    width: 1200,
    height: 800,
    category: "graduation",
  },
  {
    id: "g3",
    src: u("1541178735493-479c1a27ed24"),
    alt: "Graduate on campus steps in regalia",
    width: 800,
    height: 1000,
    category: "graduation",
  },
  {
    id: "g4",
    src: u("1564981797816-1043664bf78d"),
    alt: "Graduate portrait with tassel detail",
    width: 800,
    height: 1000,
    category: "graduation",
  },
  {
    id: "g5",
    src: u("1523580846011-d3a5bc25702b"),
    alt: "Graduation procession in the afternoon light",
    width: 1200,
    height: 800,
    category: "graduation",
  },
  {
    id: "g6",
    src: u("1519452575417-564c1401ecc0"),
    alt: "Graduate on campus lawn with diploma",
    width: 800,
    height: 1000,
    category: "graduation",
  },

  // Events
  {
    id: "e1",
    src: u("1519741497674-611481863552"),
    alt: "Candid moment at a wedding reception",
    width: 1200,
    height: 800,
    category: "events",
    featured: true,
  },
  {
    id: "e2",
    src: u("1511795409834-ef04bbd61622"),
    alt: "Dinner party toasts in warm lamp light",
    width: 1200,
    height: 800,
    category: "events",
  },
  {
    id: "e3",
    src: u("1469371670807-013ccf25f16a"),
    alt: "Concert audience silhouetted in stage glow",
    width: 1200,
    height: 800,
    category: "events",
  },
  {
    id: "e4",
    src: u("1529333166437-7750a6dd5a70"),
    alt: "Wedding couple walking through confetti",
    width: 800,
    height: 1000,
    category: "events",
  },
  {
    id: "e5",
    src: u("1464366400600-7168b8af9bc3"),
    alt: "Celebration table set at dusk",
    width: 1200,
    height: 800,
    category: "events",
  },
  {
    id: "e6",
    src: u("1530023367847-a683933f4172"),
    alt: "Event speaker silhouette with warm lights",
    width: 800,
    height: 1000,
    category: "events",
  },

  // Portrait
  {
    id: "p1",
    src: u("1524504388940-b1c1722653e1"),
    alt: "Editorial portrait with natural light",
    width: 800,
    height: 1000,
    category: "portrait",
    featured: true,
  },
  {
    id: "p2",
    src: u("1488426862026-3ee34a7d66df"),
    alt: "Contemplative portrait in soft shadow",
    width: 800,
    height: 1000,
    category: "portrait",
  },
  {
    id: "p3",
    src: u("1517841905240-472988babdf9"),
    alt: "Portrait in linen and neutral tones",
    width: 800,
    height: 1000,
    category: "portrait",
  },
  {
    id: "p4",
    src: u("1489424731084-a5d8b219a5bb"),
    alt: "Black and white portrait with window light",
    width: 800,
    height: 1000,
    category: "portrait",
  },
  {
    id: "p5",
    src: u("1485893226355-9a8c1bd0a470"),
    alt: "Close-up portrait in cream wool",
    width: 800,
    height: 1000,
    category: "portrait",
  },
  {
    id: "p6",
    src: u("1502767089025-6572583495f4"),
    alt: "Seated portrait in a sunlit studio",
    width: 1200,
    height: 800,
    category: "portrait",
  },

  // Editorial
  {
    id: "ed1",
    src: u("1515886657613-9f3515b0c78f"),
    alt: "Editorial still with warm ceramics and linen",
    width: 1200,
    height: 800,
    category: "editorial",
    featured: true,
  },
  {
    id: "ed2",
    src: u("1494790108377-be9c29b29330"),
    alt: "Editorial portrait with cream styling",
    width: 800,
    height: 1000,
    category: "editorial",
  },
  {
    id: "ed3",
    src: u("1496302662116-35cc4f36df92"),
    alt: "Editorial layout with soft pastel palette",
    width: 1200,
    height: 800,
    category: "editorial",
  },
  {
    id: "ed4",
    src: u("1487412720507-e7ab37603c6f"),
    alt: "Editorial portrait in natural light",
    width: 800,
    height: 1000,
    category: "editorial",
  },
  {
    id: "ed5",
    src: u("1516627145497-ae6968895b74"),
    alt: "Editorial flat lay of styled fashion pieces",
    width: 1200,
    height: 800,
    category: "editorial",
  },
  {
    id: "ed6",
    src: u("1503342217505-b0a15ec3261c"),
    alt: "Editorial subject in cream-draped scene",
    width: 800,
    height: 1000,
    category: "editorial",
  },
];

export const featuredPhotos = photos.filter((p) => p.featured);

export const photosByCategory = (category: PhotoCategory | "all") =>
  category === "all" ? photos : photos.filter((p) => p.category === category);

const hazelPortrait = "/gallery/hazel.png";

export const heroImage = hazelPortrait;

export const aboutPortrait = hazelPortrait;
