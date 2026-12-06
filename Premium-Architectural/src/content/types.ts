export type CategorySlug =
  | "ceiling-systems"
  | "wall-solutions"
  | "flooring-solutions"
  | "acoustic-solutions";

export type ProjectSector =
  | "residential"
  | "commercial"
  | "hospitality"
  | "office";

export interface CategoryItem {
  slug: CategorySlug;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface ProductItem {
  slug: string;
  category: CategorySlug;
  name: string;
  shortDescription: string;
  overview: string;
  isSampleData: boolean;
  image: string;
  gallery: string[];
  specifications: { label: string; value: string }[];
  materials: string[];
  finishes: { name: string; hex: string }[];
  applications: string[];
  installation: string[];
  maintenance: string[];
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
  featured?: boolean;
  summary: string;
  scope: string;
  outcome: string;
  image: string;
  beforeImage: string;
  afterImage: string;
  gallery: string[];
  relatedProductSlugs: string[];
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  sections: { heading: string; body: string }[];
  relatedProductSlugs: string[];
  relatedProjectSlugs: string[];
}

export interface CatalogueItem {
  id: string;
  edition: string;
  title: string;
  category: string;
  pages: string;
  summary: string;
  image: string;
  highlights: string[];
}
