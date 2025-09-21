'use client';

import React from 'react';
import { mapDetailsToSummary } from '@/lib/mappers';
import ProductDetailsHeroSection from './ProductDetailsHeroSection';
import ProductDetailsAbout from './ProductDetailsAbout';
import ProductDetailsSpecs from './ProductDetailsSpecs';
import ProductDetailsOrderOptions from './ProductDetailsOrderOptions';
import ProductDetailsHeroSectionHeader from './ProductDetailsHeroSectionHeader';

import { ProductType as Product } from '@/types/CategoryType';
import { useGetProductByIdQuery } from '@/lib/features/api/apiSlice';

import { useEffect, useState } from 'react';
import ProductSliderWrapper from '@/components/UI/productSlider/ProductSliderWrapper';
import { SliderType } from '@/types/SliderType';

const ProductDetails = ({ initialProduct }: { initialProduct: Product }) => {
  const {
    data: product = initialProduct, // Використовуємо initialProduct як початкове значення
    isError,
  } = useGetProductByIdQuery(initialProduct.id);

  // Стан для всіх варіантів цієї серії
  const [variants, setVariants] = useState<Product[]>([]);

  const productSummary = mapDetailsToSummary(product);

  useEffect(() => {
    async function fetchVariants() {
      // Динамічно визначаємо файл для категорії
      let file = '';
      if (product.category === 'phones') file = 'phones';
      else if (product.category === 'tablets') file = 'tablets';
      else if (product.category === 'accessories') file = 'accessories';
      if (!file) return setVariants([]);
      // Отримуємо всі детальні варіанти
      const res = await fetch(`/api/${file}`);
      const all: Product[] = await res.json();
      // Отримуємо products.json для itemId
      const productsRes = await fetch('/api/products');
      const allProducts: {
        itemId: string;
        category: string;
        color: string;
        capacity: string;
        namespaceId: string;
      }[] = await productsRes.json();
      // Додаємо itemId до кожного варіанту
      const enriched = all
        .filter((p: Product) => p.namespaceId === product.namespaceId)
        .map((variant: Product) => {
          const match = allProducts.find(
            (prod: {
              itemId: string;
              category: string;
              color: string;
              capacity: string;
              namespaceId: string;
            }) =>
              prod.category === variant.category &&
              prod.color === variant.color &&
              prod.capacity === variant.capacity &&
              prod.namespaceId === variant.namespaceId,
          );
          return { ...variant, itemId: match ? match.itemId : variant.id };
        });
      setVariants(enriched);
    }
    fetchVariants();
  }, [product.namespaceId, product.category]);

  // if (isLoading) {
  //   // Цей стан буде видимий тільки при клієнтській навігації
  //   return <div>Завантаження деталей товару...</div>;
  // }

  if (isError) {
    return <div>Помилка оновлення даних.</div>;
  }

  const allSpecs = [
    { label: 'Screen', value: product.screen },
    { label: 'Resolution', value: product.resolution },
    { label: 'Processor', value: product.processor },
    { label: 'RAM', value: product.ram },
    { label: 'Built in memory', value: product.capacity },
    { label: 'Camera', value: product.camera },
    { label: 'Zoom', value: product.zoom },
    { label: 'Cell', value: product.cell.join(', ') },
  ];

  const specsData = allSpecs.filter(
    (spec): spec is { label: string; value: string } =>
      spec.value !== undefined,
  );

  return (
    <div className="flex flex-col sm:flex-row sm:flex-wrap dark:bg-dark-theme-bg ">
      <ProductDetailsHeroSectionHeader
        name={product.name}
        category={product.category}
      />
      <div className="w-full sm:w-1/2 sm:px-4">
        <ProductDetailsHeroSection
          category={product.category}
          name={product.name}
          images={product.images}
        />
      </div>
      <div className="w-full sm:w-1/2 sm:px-4">
        <ProductDetailsOrderOptions
          product={productSummary}
          namespaceId={product.namespaceId}
          colorsAvailable={product.colorsAvailable}
          color={product.color}
          capacityAvailable={product.capacityAvailable}
          capacity={product.capacity}
          priceDiscount={product.priceDiscount}
          priceRegular={product.priceRegular}
          variants={variants}
        />
      </div>
      <div className="w-full lg:flex lg:gap-8 mt-8">
        <div className="w-full sm:px-4 mt-8">
          <ProductDetailsAbout description={product.description} />
        </div>
        <div className="w-full sm:px-4 mt-8">
          <ProductDetailsSpecs specsData={specsData} />
        </div>
      </div>
      {/* TODO add data for slider here */}
      <ProductSliderWrapper
        type={SliderType.Related}
        productId={product.id}
      />
    </div>
  );
};

export default ProductDetails;
