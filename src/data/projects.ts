import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Urban Apartment Interior Concept",
    slug: "urban-apartment-interior-concept",
    category: "Interior Concepts",
    label: "Concept Study",
    description: "A warm, material-led study for compact urban living.",
    image: "/images/projects/urban-apartment.jpg",
    tags: ["Interiors", "Material study", "Residential"],
  },
  {
    title: "Boutique Retail Space Study",
    slug: "boutique-retail-space-study",
    category: "Architectural Studies",
    label: "Design Template",
    description: "A flexible retail environment shaped around display and flow.",
    image: "/images/projects/boutique-retail.jpg",
    tags: ["Retail", "Spatial planning", "Identity"],
  },
  {
    title: "Museum Gallery Experience Concept",
    slug: "museum-gallery-experience-concept",
    category: "Museum Experiences",
    label: "Concept Study",
    description: "A visitor journey built through rhythm, pause, and storytelling.",
    image: "/images/projects/museum-gallery.jpg",
    tags: ["Curation", "Experience", "Narrative"],
  },
  {
    title: "Custom Display Unit Prototype",
    slug: "custom-display-unit-prototype",
    category: "Manufactured Elements",
    label: "Prototype Direction",
    description: "A modular display system balancing craft and repeatability.",
    image: "/images/projects/display-unit.jpg",
    tags: ["Prototype", "Fabrication", "Display"],
  },
  {
    title: "Heritage Wall Installation Concept",
    slug: "heritage-wall-installation-concept",
    category: "Museum Experiences",
    label: "Concept Study",
    description: "A layered installation translating archive material into space.",
    image: "/images/projects/heritage-wall.jpg",
    tags: ["Heritage", "Installation", "Storytelling"],
  },
  {
    title: "Modular Decorative Panel Study",
    slug: "modular-decorative-panel-study",
    category: "Manufactured Elements",
    label: "Design Template",
    description: "A repeatable surface system exploring shadow, pattern, and scale.",
    image: "/images/projects/decorative-panel.jpg",
    tags: ["Surface", "Pattern", "Modular"],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
