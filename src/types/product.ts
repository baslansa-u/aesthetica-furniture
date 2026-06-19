export interface ProductImage {
  id: string;
  url: string;
  alt: string | null;
  position: number;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  color: string | null;
}

export interface Dimension {
  width: string | null;
  depth: string | null;
  height: string | null;
  weight: string | null;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
}

export interface Review {
  id: string;
  rating: number;
  title: string;
  body: string;
  verified: boolean;
  createdAt: Date;
  user: {
    name: string | null;
    image: string | null;
  };
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAt: number | null;
  badge: string | null;
  inStock: boolean;
  featured: boolean;
  createdAt: Date;
  category: Category;
  images: ProductImage[];
  variants: ProductVariant[];
  dimensions: Dimension | null;
  reviews?: Review[];
  _count?: {
    reviews: number;
  };
}

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  materials?: string[];
  styles?: string[];
  inStock?: boolean;
  page?: number;
  limit?: number;
  sort?: "featured" | "price_asc" | "price_desc" | "newest";
}

export interface ProductListResult {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
}
