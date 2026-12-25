export interface Product {
  id: number;
  title: string;
  soldCount: number;
  price: number;

  images: {
    id: string;
    url: string;
    alt: string;
  }[];

  colors: {
    id: string;
    name: string;
    hex: string;
  }[];

  sizes: string[];
  description: string;

  material: string;
  badge: string;
  badgeStyle: string;
  inStock: boolean;
  createdAt: string;
}