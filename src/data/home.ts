export type HomeAccent = "bronze" | "stone" | "burgundy" | "metal";

export type HomeService = {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  href: string;
  image: string;
  detailImage: string;
  imageAlt: string;
  detailAlt: string;
  accent: HomeAccent;
  layout: "large" | "tall" | "wide" | "detail";
};

export const homeServices: HomeService[] = [
  {
    id: "interiors",
    number: "01",
    category: "Space & atmosphere",
    title: "Interior Design & Decoration",
    description: "Spaces shaped around people, material, and everyday life.",
    href: "/services/interior-design",
    image: "/images/home/indian-residence-living.webp",
    detailImage: "/images/home/indian-residence-dining.webp",
    imageAlt: "Warm compact Indian apartment living room concept",
    detailAlt: "Teak and cane dining corner in an Indian apartment concept",
    accent: "bronze",
    layout: "large",
  },
  {
    id: "architecture",
    number: "02",
    category: "Form & proportion",
    title: "Architectural Consultancy",
    description: "Clarity, proportion, and purpose translated into spatial form.",
    href: "/services/architectural-consultancy",
    image: "/images/home/architecture-model.webp",
    detailImage: "/images/home/corporate-meeting.webp",
    imageAlt: "Climate-responsive courtyard house model and working drawings",
    detailAlt: "Material-led corporate meeting room concept",
    accent: "stone",
    layout: "tall",
  },
  {
    id: "museum",
    number: "03",
    category: "Narrative & experience",
    title: "Museum Curations",
    description: "Stories transformed into meaningful visitor experiences.",
    href: "/services/museum-curation",
    image: "/images/home/museum-gallery.webp",
    detailImage: "/images/home/retail-boutique.webp",
    imageAlt: "Warm burgundy museum gallery concept",
    detailAlt: "Contemporary textile display detail",
    accent: "burgundy",
    layout: "wide",
  },
  {
    id: "manufacturing",
    number: "04",
    category: "Craft & making",
    title: "Light Manufacturing",
    description: "Custom elements, prototypes, and crafted objects made tangible.",
    href: "/services/light-manufacturing",
    image: "/images/home/manufacturing-workshop.webp",
    detailImage: "/images/home/architecture-model.webp",
    imageAlt: "Custom timber and steel unit being developed in a workshop",
    detailAlt: "Material and fabrication study detail",
    accent: "metal",
    layout: "detail",
  },
];

export const featuredConcept = {
  eyebrow: "Featured concept study",
  title: "A contemporary Indian home in warm layers",
  category: "Interior Concept Study",
  narrative:
    "An exploration of compact urban living through teak, cane, local stone, soft daylight, and spaces planned around everyday family rituals.",
  image: "/images/home/indian-residence-living.webp",
  imageAlt: "Compact Indian apartment living room concept with teak and cane",
  href: "/projects/urban-apartment-interior-concept",
  metadata: ["Residential", "Bengaluru context", "Concept direction"],
};

export const capabilities = [
  {
    number: "01",
    title: "Architecture",
    copy: "Establishes structure, proportion, climate response, and spatial clarity.",
  },
  {
    number: "02",
    title: "Interiors",
    copy: "Shapes daily use through material, light, furniture, and atmosphere.",
  },
  {
    number: "03",
    title: "Making",
    copy: "Carries the idea into custom objects, prototypes, and built elements.",
  },
  {
    number: "04",
    title: "Curation",
    copy: "Connects objects and environments through story and visitor experience.",
  },
];

export const materialProcess = [
  {
    label: "Plan",
    title: "Climate-responsive form",
    image: "/images/home/architecture-model.webp",
    alt: "Architectural model and working drawings",
    ratio: "portrait",
  },
  {
    label: "Material",
    title: "Teak, cane, stone",
    image: "/images/home/indian-residence-dining.webp",
    alt: "Warm timber and cane dining interior concept",
    ratio: "landscape",
  },
  {
    label: "Compose",
    title: "Space around daily life",
    image: "/images/home/indian-residence-living.webp",
    alt: "Compact Indian apartment concept",
    ratio: "square",
  },
  {
    label: "Fabricate",
    title: "Joinery and metalwork",
    image: "/images/home/manufacturing-workshop.webp",
    alt: "Timber and steel unit in a fabrication workshop",
    ratio: "landscape",
  },
  {
    label: "Curate",
    title: "Object, light, narrative",
    image: "/images/home/museum-gallery.webp",
    alt: "Museum display and gallery lighting concept",
    ratio: "portrait",
  },
];
