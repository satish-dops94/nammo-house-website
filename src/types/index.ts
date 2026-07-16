export type NavigationItem = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  slug: string;
  description: string;
  focusAreas: string[];
};

export type Project = {
  title: string;
  slug: string;
  category: string;
  label: "Concept Study" | "Design Template" | "Prototype Direction";
  description: string;
  image: string;
  tags: string[];
  location?: string;
  year?: string;
};
