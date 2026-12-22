// Only publish studio-approved details here. Blank contact fields stay hidden.
export const studio = {
  name: "Aura Interiors",
  tagline: "Designing Spaces. Creating Experiences.",
  city: "Vijayawada",
  state: "Andhra Pradesh",
  address: "",
  hours: "",
  email: "",
  phone: "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  site: "",
  instagram: "",
  facebook: "",
  googleReviews: "",
  privacy: "",
  terms: "",
  map: "https://www.google.com/maps?q=Vijayawada%2C%20Andhra%20Pradesh%2C%20India&z=12&output=embed",
  directions: "",
  credit: "", // Optional https://flowfoundryai.in/
};
export const siteUrl = (
  studio.site ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.CF_PAGES_URL ||
  "http://localhost:4311"
).replace(/\/$/, "");
export const images = {
  hero: "Garden-facing living room with timber tables and soft upholstered seating",
  teak: "Open lounge framed by timber beams and pendant lights",
  wood: "Modular island kitchen with wood cabinetry and black counters",
  bedroom: "Layered neutral bedding and a wall of fitted wardrobes",
  kitchen: "Pale kitchen cabinetry beside a sunlit garden window",
  calm: "Low sofa against warm wood panelling with a potted plant",
  garden: "Tall windows opening a compact living space to the garden",
  lounge: "Soft grey sofa under abstract artwork and warm evening light",
  suite: "Neutral bedroom with built-in storage and a padded headboard",
  olive: "Olive accent wall, wooden floor and a wide corner window",
  studio: "Task light and worktable beside a studio window",
  samples: "Swatches, sketches and ceramics on a designer’s desk",
  swatches: "Colour samples held over an interior floor plan",
  screen: "Sitting area with daylight filtering through a patterned screen",
  office: "Long worktable under geometric lighting in a wood-lined office",
  atrium: "Sculptural staircase over a lobby seating area",
  galley: "U-shaped fitted kitchen with built-in appliances",
  blue: "Blue lower cabinets and white overhead kitchen storage",
  loft: "Timber dining table and high windows in an open-plan home",
  villa: "Poolside terrace opening into a light-filled villa",
  linen: "Bright bedroom with linen bedding and natural timber",
};
export type ImageKey = keyof typeof images;
export const hero: { image: ImageKey; room: string; name: string }[] = [
  { image: "hero", room: "Living Room", name: "Garden House" },
  { image: "kitchen", room: "Modular Kitchen", name: "The Window Kitchen" },
  { image: "bedroom", room: "Bedroom", name: "The Quiet Suite" },
  { image: "teak", room: "Villa", name: "Timber Court" },
];
export const photos = {
  about: "studio",
  detail: "samples",
  consultation: "screen",
  banner: "loft",
} satisfies Record<string, ImageKey>;
export const stats: {
  label:
    | "Years of experience"
    | "Completed projects"
    | "Happy customers"
    | "Locations served";
  value: number;
  verified: boolean;
}[] = [];
export const reviews: {
  verified: boolean;
  name: string;
  location: string;
  property: string;
  rating: number;
  review: string;
  photo?: ImageKey;
}[] = [];
export const verifiedReviews = reviews.filter((r) => r.verified);
export const navigation = [
  ["home", "Home"],
  ["about", "About Us"],
  ["services", "Services"],
  ["portfolio", "Portfolio"],
  ["process", "Our Process"],
  ...(verifiedReviews.length ? [["testimonials", "Testimonials"]] : []),
  ["contact", "Contact Us"],
];
export const comparison: {
  before: ImageKey;
  after: ImageKey;
  name: string;
} | null = null;
export const services: { name: string; image: ImageKey; benefit: string }[] = [
  {
    name: "Residential Interiors",
    image: "calm",
    benefit:
      "Bring a whole home together with a consistent palette and a layout that fits your family.",
  },
  {
    name: "Modular Kitchens",
    image: "wood",
    benefit:
      "Keep prep, cooking and clean-up within easy reach, with a place for every utensil.",
  },
  {
    name: "Bedroom Interiors",
    image: "linen",
    benefit:
      "Make room to unwind with discreet storage, soft lighting and tactile fabrics.",
  },
  {
    name: "Living Room Interiors",
    image: "garden",
    benefit:
      "Arrange seating for conversation while keeping a clear path through the room.",
  },
  {
    name: "Commercial Interiors",
    image: "office",
    benefit:
      "Balance private work, collaboration and a welcoming first impression.",
  },
  {
    name: "Renovation & Remodeling",
    image: "swatches",
    benefit:
      "Decide what to keep and where new finishes or a change of layout will help most.",
  },
];
export const filters = [
  "All Projects",
  "Living Rooms",
  "Bedrooms",
  "Modular Kitchens",
  "Villas",
  "Apartments",
  "Commercial",
] as const;
export type Project = {
  name: string;
  image: ImageKey;
  property: string;
  style: string;
  location?: string;
  concept: boolean;
  filters: (typeof filters)[number][];
};
export const projects: Project[] = [
  {
    name: hero[0].name,
    image: "hero",
    property: "Villa",
    style: "Tropical modern",
    filters: ["Living Rooms", "Villas"],
    concept: true,
  },
  {
    name: "Olive & Oak",
    image: "olive",
    property: "Apartment",
    style: "Contemporary",
    filters: ["Bedrooms", "Apartments"],
    concept: true,
  },
  {
    name: hero[1].name,
    image: "kitchen",
    property: "Independent house",
    style: "Natural minimalism",
    filters: ["Modular Kitchens"],
    concept: true,
  },
  {
    name: "The Atrium",
    image: "atrium",
    property: "Commercial lobby",
    style: "Sculptural",
    filters: ["Commercial"],
    concept: true,
  },
  {
    name: hero[3].name,
    image: "teak",
    property: "Villa",
    style: "Organic modern",
    filters: ["Villas", "Living Rooms"],
    concept: true,
  },
  {
    name: "The Stone Kitchen",
    image: "galley",
    property: "Apartment",
    style: "Minimalist",
    filters: ["Modular Kitchens", "Apartments"],
    concept: true,
  },
  {
    name: "Dusk",
    image: "lounge",
    property: "Apartment",
    style: "Soft modern",
    filters: ["Living Rooms", "Apartments"],
    concept: true,
  },
  {
    name: hero[2].name,
    image: "bedroom",
    property: "Villa",
    style: "Contemporary",
    filters: ["Bedrooms", "Villas"],
    concept: true,
  },
  {
    name: "The Blue Kitchen",
    image: "blue",
    property: "Apartment",
    style: "Two-tone",
    filters: ["Modular Kitchens", "Apartments"],
    concept: true,
  },
  {
    name: "Lightwell",
    image: "suite",
    property: "Apartment",
    style: "Modern classic",
    filters: ["Bedrooms", "Apartments"],
    concept: true,
  },
  {
    name: "The Workshop",
    image: "office",
    property: "Office",
    style: "Industrial",
    filters: ["Commercial"],
    concept: true,
  },
  {
    name: "Poolside House",
    image: "villa",
    property: "Villa",
    style: "Mediterranean",
    filters: ["Villas"],
    concept: true,
  },
];
export const benefits = [
  [
    "Custom design",
    "Start with the routines, furniture and favourite objects that make the space yours.",
  ],
  [
    "Clear estimates",
    "Compare costs by room, including fittings, finishes and labour.",
  ],
  [
    "Material quality",
    "Consider how each surface will wear, feel and clean in daily use.",
  ],
  [
    "Project management",
    "Agree on a point of contact for decisions and site updates.",
  ],
  [
    "Scheduling",
    "Plan around material deliveries, installation and your move-in date.",
  ],
  [
    "After-sales support",
    "Discuss care instructions, warranty terms and who to contact after handover.",
  ],
];
export const steps = [
  [
    "Free Consultation",
    "Bring a floor plan and a few reference photos. Leave with a design direction and a list of priorities for your budget.",
  ],
  [
    "Site Visit",
    "Review measurements, daylight, electrical points and plumbing with the designer. These notes shape your layout.",
  ],
  [
    "Design & 3D Visualization",
    "See furniture, storage and finishes together in a 3D preview. Agree on changes before work begins.",
  ],
  [
    "Execution",
    "Follow the installation schedule and review progress as cabinetry, lighting and finishes come together.",
  ],
  [
    "Handover",
    "Walk through each room, list any adjustments and collect care instructions for your new finishes.",
  ],
];
export const properties = [
  "1 BHK",
  "2 BHK",
  "3 BHK",
  "Villa",
  "Independent House",
  "Commercial Space",
  "Other",
];
export const budgets = [
  "Below ₹3 lakh",
  "₹3–5 lakh",
  "₹5–10 lakh",
  "₹10–20 lakh",
  "Above ₹20 lakh",
  "Need Guidance",
];
export const faqs = [
  [
    "How much do home interiors cost in Vijayawada?",
    "The floor area, amount of fitted storage, materials and hardware all affect cost. Share your floor plan and priority rooms to discuss an estimate.",
  ],
  [
    "Is the first consultation free?",
    "Yes. Use the consultation form to request a free discussion about your space, budget and preferred style.",
  ],
  [
    "How long will my project take?",
    "Timing depends on site readiness, approvals and material lead times. Share your target move-in date so the studio can discuss a realistic schedule.",
  ],
  [
    "Can I see a 3D preview before installation?",
    "The design stage includes a 3D preview. Confirm which rooms and views you’d like to see when agreeing on the scope.",
  ],
  [
    "Can I customise colours, materials and finishes?",
    "Yes. Bring a photo or sample you like and discuss how to pair it with the flooring, cabinetry and lighting.",
  ],
  [
    "Can you design my entire home?",
    "Yes. You can enquire about a full apartment, villa or independent house, or start with one room.",
  ],
  [
    "What warranty applies to my interiors?",
    "Coverage varies by product, supplier and scope. Ask for written warranty terms for hardware, surfaces and installation before approval.",
  ],
  [
    "Which locations do you serve?",
    "Aura Interiors is based in Vijayawada, Andhra Pradesh. Include your city and neighbourhood so the studio can confirm site visit availability.",
  ],
  [
    "Can we work within a fixed budget?",
    "Share your limit and what matters most. Alternatives can include simpler finishes, standard fittings or completing the work in phases.",
  ],
];
