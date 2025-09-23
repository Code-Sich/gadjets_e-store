'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import CompareSlider from './CompareSlider';
import { ProductType } from '@/types/CategoryType';
import { CategoryName } from '@/types/CategoryName';
import { mapProductTypeToProduct } from '@/lib/utils';
import { Product } from '@/types/product';
import SelectArrow from '@/components/UI/SelectArrow';
import {
  clearCompare,
  clearCompareByCategory,
} from '@/lib/features/compare/compareSlice';
import CategoryHeader from '@/components/UI/CategoryHeader';

const categoryLabels: Partial<Record<CategoryName, string>> = {
  [CategoryName.Phones]: 'Phones',
  [CategoryName.Tablets]: 'Tablets',
  [CategoryName.Accessories]: 'Accessories',
};

const ComparePage = () => {
  const compareItems = useSelector(
    (state: RootState) => state.persisted.compare.items,
  );

  const [mounted, setMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryName | ''>(
    '',
  );
  const dispatch = useDispatch();

  useEffect(() => setMounted(true), []);

  const itemsByCategory = useMemo(() => {
    return compareItems.reduce<Record<CategoryName, ProductType[]>>(
      (acc, item) => {
        if (!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
      },
      {} as Record<CategoryName, ProductType[]>,
    );
  }, [compareItems]);

  useEffect(() => {
    const firstCategory = Object.keys(itemsByCategory)[0] as
      | CategoryName
      | undefined;
    if (firstCategory && !selectedCategory) setSelectedCategory(firstCategory);
  }, [itemsByCategory, selectedCategory]);

  if (!mounted) return null;

  if (compareItems.length < 2)
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Для порівняння потрібні щонайменше два товари
      </div>
    );

  const products: Product[] =
    selectedCategory ?
      itemsByCategory[selectedCategory].map(mapProductTypeToProduct)
    : [];

  return (
    <div className="pt-6 px-4 sm:px-8">
      <CategoryHeader
        categoryName={CategoryName.Compare}
        total={products.length}
      />

      <div className="relative w-34 sm:w-47 lg:w-44 mt-4">
        <label className="block py-2 font-[700] text-[12px] text-light-theme-text-menu dark:text-text-gray">
          Choose category
        </label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as CategoryName)}
          className="w-full appearance-none bg-light-theme-bg-dark
                  dark:bg-dark-theme-btn-selected px-4 py-2 pr-10
                  font-[600] text-[14px] leading-[21px]
                  text-light-theme-text dark:text-text-light border
                  border-light-theme-border-active
                  focus:outline-none focus:ring-0 
                  dark:border-dark-theme-btn-selected cursor-pointer"
        >
          {Object.keys(itemsByCategory).map((category) => (
            <option
              key={category}
              value={category}
            >
              {categoryLabels[category as CategoryName] || category}
            </option>
          ))}
        </select>
        <div className="py-3">
          <SelectArrow />
        </div>
      </div>

      {products.length >= 2 ?
        <CompareSlider
          key={selectedCategory}
          title={
            categoryLabels[selectedCategory as CategoryName] ?? selectedCategory
          }
          products={products}
        />
      : <div className="text-gray-500">
          At least two items required for the compression
        </div>
      }

      {/* Кнопки очищення */}
      <div className="flex gap-4">
        <button
          onClick={() => dispatch(clearCompare())}
          className="hover:bg-light-theme-checkout-shoppingcart dark:bg-transparent dark:hover:bg-dark-theme-btn-hover
      text-light-theme-text-menu hover:text-dark-theme-text hover:border-0 dark:text-dark-theme-border-hover 
      h-15 w-50 flex justify-center items-center border border-light-theme-border-active dark:border-dark-theme-border-color
      lg:text-[16px] leading-[21px] rounded-[8px] transition-transform duration-500 hover:cursor-pointer hover:shadow-[0_0_13px_0_rgba(23,32,49,0.4)] hover:scale-110"
        >
          Clear all comparisons
        </button>

        {selectedCategory && (
          <button
            onClick={() => {
              dispatch(clearCompareByCategory(selectedCategory));
              // Обновляем выбранную категорию после очистки
              const remainingCategories = Object.keys(itemsByCategory).filter(
                (category) => category !== selectedCategory,
              ) as CategoryName[];
              setSelectedCategory(remainingCategories[0] || '');
            }}
            className="text-light-theme-text-menu hover:text-dark-theme-text hover:bg-[#EB5757] 
        dark:text-dark-theme-border-hover hover:border-0 h-15 w-50 flex justify-center items-center
        border border-light-theme-border-active dark:border-dark-theme-border-color
        lg:text-[16px] leading-[21px] rounded-[8px] transition-transform duration-500 hover:cursor-pointer hover:shadow-[0_0_13px_0_rgba(23,32,49,0.4)] hover:scale-110"
          >
            Clear comparisons in this category
          </button>
        )}
      </div>
    </div>
  );
};

export default ComparePage;
