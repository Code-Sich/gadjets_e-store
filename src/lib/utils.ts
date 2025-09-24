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
    itemId: product.id,
    category: product.category,
    name: product.name || 'Без назви',
    // @ts-expect-error TS2332: The type “string | undefined” cannot be assigned to the type “string”.
    image: Array.isArray(product.images) ? product.images[0] : product.image,
    price: product.priceDiscount ?? 0,
    fullPrice: product.priceRegular ?? 0,
    screen: product.screen ?? '—',
    capacity: product.capacity ?? '—',
    ram: product.ram ?? '—',
    color: product.color ?? '—',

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
