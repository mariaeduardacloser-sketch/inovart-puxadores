export type CatalogImage = { src: string; alt: string };

export type CatalogProduct = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  sku?: string;
  price?: number;
  compareAtPrice?: number;
  currency: string;
  available: boolean;
  images: CatalogImage[];
  variants?: Array<{ id: string; name: string; sku?: string; price?: number; available: boolean }>;
  productUrl?: string;
  source: "local" | "nuvemshop";
};

export type CatalogCategory = {
  id: string;
  name: string;
  slug: string;
  image?: string;
};
