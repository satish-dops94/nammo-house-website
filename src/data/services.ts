import type { Service } from "@/types";

export const services: Service[] = [
  {
    title: "Interior Design & Decoration",
    slug: "interior-design",
    description:
      "Curated interiors that balance function, personality, comfort, and visual identity.",
    focusAreas: [
      "Residential interiors",
      "Commercial interiors",
      "Space styling",
      "Furniture selection",
      "Material palettes",
      "Lighting and decor planning",
    ],
  },
  {
    title: "Architectural Consultancy",
    slug: "architectural-consultancy",
    description:
      "Thoughtful architectural guidance for spaces that need clarity, structure, and long-term usability.",
    focusAreas: [
      "Concept planning",
      "Spatial layouts",
      "Design consultation",
      "Facade ideas",
      "Functional planning",
      "Design documentation support",
    ],
  },
  {
    title: "Museum Curations",
    slug: "museum-curation",
    description:
      "Curation-led environments that turn collections, stories, and cultural narratives into spatial experiences.",
    focusAreas: [
      "Exhibition concepts",
      "Display design",
      "Visitor journey planning",
      "Storytelling",
      "Cultural installations",
      "Experience design",
    ],
  },
  {
    title: "Light Manufacturing",
    slug: "light-manufacturing",
    description:
      "Custom-built design elements, objects, and fabrication support for interiors, exhibitions, and creative spaces.",
    focusAreas: [
      "Custom fixtures",
      "Display units",
      "Decor objects",
      "Interior elements",
      "Exhibition components",
      "Small-batch design manufacturing",
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
