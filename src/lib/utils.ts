import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { Product } from '@/types/product';
import { ProductType } from '@/types/CategoryType';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function mapProductTypeToProduct(product: ProductType): Product {
  return {
    id: product.id,
    itemId: product.itemId,
    category: product.category,
    name: product.name || 'Без назви',
    image: Array.isArray(product.images) ? product.images[0] : product.image,
    price: product.priceDiscount ?? 0,
    fullPrice: product.priceRegular ?? 0,
    screen: product.screen ?? '—',
    capacity: product.capacity ?? '—',
    ram: product.ram ?? '—',
    color: product.color ?? '—',
    year: product.year ?? 2023,

    processor: product.processor ?? '—',
    resolution: product.resolution ?? '—',
    camera: product.camera ?? '—',
    zoom: product.zoom ?? '—',
    cell:
      Array.isArray(product.cell) ?
        product.cell.join(', ')
      : (product.cell ?? '—'),
  };
}
