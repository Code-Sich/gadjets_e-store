import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { Category, Product } from '@/types/product';
import { ProductType } from '@/types/CategoryType';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function mapProductTypeToProduct(product: ProductType): Product {
  return {
    // Ідентифікатори для синхронізації в Redux
    id: product.id, // може бути string | number
    itemId: product.id, // використовується для порівняння

    category: product.category as Category,
    name: product.name || 'Без назви',

    // Гарантуємо, що завжди є картинка
    image:
      Array.isArray(product.images) && product.images.length > 0 ?
        product.images[0]
      : (product.image ?? ''),

    // Ціни
    price: product.priceDiscount ?? 0,
    fullPrice: product.priceRegular ?? 0,

    // Основні характеристики
    screen: product.screen ?? '—',
    capacity: product.capacity ?? '—',
    ram: product.ram ?? '—',
    color: product.color ?? '—',

    // Додаткові характеристики
    processor: product.processor ?? '—',
    resolution: product.resolution ?? '—',
    camera: product.camera ?? '—',
    zoom: product.zoom ?? '—',

    // Залишаємо як масив для коректної синхронізації
    cell: product.cell ?? [],

    // Додаткові обов'язкові поля
    year: new Date().getFullYear(), // або 0, якщо хочеш
  };
}
