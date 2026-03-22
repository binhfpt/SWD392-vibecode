export interface ProductVariant {
  id: number;
  size: string;
  color: string;
  price: number;
  sku: string;
}

export interface ProductImage {
  id: number;
  imageUrl: string;
  isPrimary: boolean;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  basePrice: number;
  categoryId: number;
  categoryName?: string;
  brandId: number;
  brandName?: string;
  images: ProductImage[];
  variants: ProductVariant[];
}
