export interface Product {
  id: string;
  name: string;
  description: string;
  sku: string;
  price: number;
  originalPrice?: number;
  costPrice?: number;
  category: string;
  subcategory?: string;
  brand: string;
  gender: 'men' | 'women' | 'children' | 'unisex';
  images: ProductImage[];
  variants: ProductVariant[];
  specifications: ProductSpecifications;
  seo: ProductSEO;
  status: 'draft' | 'published' | 'archived';
  isFeatured: boolean;
  isNewArrival: boolean;
  isOnSale: boolean;
  rating: number;
  reviewCount: number;
  totalStock: number;
  lowStockThreshold: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: number;
  url: string;
  isPrimary: boolean;
  alt: string;
}

export interface ProductVariant {
  id: number;
  size: string;
  color: string;
  stock: number;
  sku: string;
  price?: number; // Optional override price
}

export interface ProductSpecifications {
  material?: string;
  fit?: string;
  care?: string;
  weight?: string;
  dimensions?: string;
  [key: string]: any;
}

export interface ProductSEO {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image?: string;
  parentId?: number;
  isActive: boolean;
  sortOrder: number;
  seo?: {
    metaTitle: string;
    metaDescription: string;
  };
}

export interface FilterOptions {
  gender?: string[];
  category?: string[];
  size?: string[];
  color?: string[];
  priceMin?: number;
  priceMax?: number;
  brand?: string[];
  rating?: number;
  isOnSale?: boolean;
  isNewArrival?: boolean;
  inStock?: boolean;
}

export interface ProductListResponse {
  products: Product[];
  totalCount: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PriceRange {
  min: number;
  max: number;
  label: string;
}
