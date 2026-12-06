export type SolutionCategorySlug =
  | "ceiling-systems"
  | "wall-solutions"
  | "flooring-solutions"
  | "acoustic-solutions";

export type ProjectSector =
  | "residential"
  | "commercial"
  | "hospitality"
  | "office";

export interface SolutionCategory {
  slug: SolutionCategorySlug;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface ProductItem {
  slug: string;
  category: SolutionCategorySlug;
  name: string;
  subtitle: string;
  description: string;
  isSampleData: boolean;
  heroImage: string;
  gallery: string[];
  specifications: { label: string; value: string }[];
  materialsAndFinishes: { name: string; swatchHex: string; note: string }[];
  applications: string[];
  installationInfo: string[];
  relatedProjectSlugs: string[];
  relatedProductSlugs: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  sector: ProjectSector;
  sectorLabel: string;
  location?: string;
  isSampleData: boolean;
  summary: string;
  challenge: string;
  solution: string;
  coverImage: string;
  beforeImage: string;
  afterImage: string;
  gallery: string[];
  relatedProductSlugs: string[];
  layoutVariant?: "tall" | "wide" | "standard";
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  sections: { heading: string; body: string }[];
  pullQuote: string;
  relatedCategory: SolutionCategorySlug;
}

export interface CatalogueSpread {
  id: string;
  pageRange: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
}
