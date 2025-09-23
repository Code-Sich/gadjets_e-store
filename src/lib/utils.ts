import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { Product } from '@/types/product';
import { ProductType } from '@/types/CategoryType';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export function mapProductTypeToProduct(product: ProductType): Product {
  return {
    id: +`${product.id}-${product.color}-${product.capacity}`,
    itemId: String(product.itemId),
    category: product.category,
    name: product.name || 'Без назви',
    image: Array.isArray(product.images) ? product.images[0] : product.image,
    price: product.price ?? 0,
    fullPrice: product.fullPrice ?? 0,
    screen: product.screen ?? '—',
    capacity: product.capacity ?? '—',
    ram: product.ram ?? '—',
    color: product.color ?? '—',
    year: product.year ?? 2023,
  };
}
