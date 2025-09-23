'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import CompareSlider from '@/app/compare/CompareSlider';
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
import ActionButton from '@/components/UI/ActionButton';

const categoryLabels: Partial<Record<CategoryName, string>> = {
  [CategoryName.Phones]: 'Phones',
  [CategoryName.Tablets]: 'Tablets',
  [CategoryName.Accessories]: 'Accessories',
};

const ComparePage = () => {
  const compareItems = useSelector(
    (state: RootState) => state.persisted.compare.items,
  );
  console.log('Compare Items:', compareItems);

  const [mounted, setMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryName | ''>(
    '',
  );
  const dispatch = useDispatch();

  useEffect(() => setMounted(true), []);

  // Групуємо товари по категоріях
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

  // Список доступних категорій з товарами
  const availableCategories = Object.keys(itemsByCategory).filter(
    (cat) => itemsByCategory[cat as CategoryName].length > 0,
  ) as CategoryName[];

  // Автоматичний вибір категорії при зміні товарів
  useEffect(() => {
    if (!selectedCategory && availableCategories.length > 0) {
      setSelectedCategory(availableCategories[0]);
    } else if (
      selectedCategory &&
      (!itemsByCategory[selectedCategory] ||
        itemsByCategory[selectedCategory].length === 0)
    ) {
      // Якщо поточна категорія порожня, беремо наступну доступну
      setSelectedCategory(availableCategories[0] || '');
    }
  }, [selectedCategory, itemsByCategory, availableCategories]);

  if (!mounted) return null;

  const products: Product[] =
    selectedCategory && itemsByCategory[selectedCategory] ?
      itemsByCategory[selectedCategory].map(mapProductTypeToProduct)
    : [];

  const hasProducts = products.length > 0;
  if (!hasProducts) {
    return (
      <div className=" mx-4 sm:mx-6 lg-max:mx-8 flex justify-center items-center flex-col py-20 dark:bg-dark-theme-bg">
        <h1 className="text-[32px] sm:text-[48px] font-[800] text-light-theme-text dark:text-dark-theme-text mb-4">
          Your compare list is empty
        </h1>
        <p className="text-light-theme-text-menu dark:text-text-gray mb-8">
          Looks like you haven&apos;t added anything yet.
        </p>
        <ActionButton name="Start Shopping" />
      </div>
    );
  }
  return (
    <div className="pt-6 px-4 sm:px-8">
      <CategoryHeader
        categoryName={CategoryName.Compare}
        total={products.length}
      />

      {hasProducts && (
        <>
          {/* Вибір категорії */}
          <div className="relative w-34 sm:w-47 lg:w-44 mt-4">
            <label className="block py-2 font-[700] text-[12px] text-light-theme-text-menu dark:text-text-gray">
              Choose category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value as CategoryName)
              }
              className="w-full appearance-none bg-light-theme-bg-dark
                  dark:bg-dark-theme-btn-selected px-4 py-2 pr-10
                  font-[600] text-[14px] leading-[21px]
                  text-light-theme-text dark:text-text-light border
                  border-light-theme-border-active
                  focus:outline-none focus:ring-0 
                  dark:border-dark-theme-btn-selected cursor-pointer"
            >
              {availableCategories.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {categoryLabels[category] || category}
                </option>
              ))}
            </select>
            <div className="py-3">
              <SelectArrow />
            </div>
          </div>

          {/* Слайдер порівняння */}
          <CompareSlider
            key={selectedCategory}
            title={
              categoryLabels[selectedCategory as CategoryName] ??
              selectedCategory
            }
            products={products}
          />

          {/* Кнопки очищення */}
          <div className="flex gap-4 mt-6 mb-14 sm:mb-16 lg-max:mb-20">
            <button
              onClick={() => dispatch(clearCompare())}
              className="hover:bg-light-theme-checkout-shoppingcart dark:bg-transparent dark:hover:bg-dark-theme-btn-hover
                text-light-theme-text-menu hover:text-dark-theme-text hover:border-0 dark:text-dark-theme-border-hover 
                h-15 w-50 flex justify-center items-center border border-light-theme-border-active dark:border-dark-theme-border-color
                lg:text-[16px] leading-[21px] rounded-[8px] transition-transform duration-500 hover:cursor-pointer hover:shadow-[0_0_13px_0_rgba(23,32,49,0.4)] hover:scale-110"
            >
              Clear all comparisons
            </button>

            <button
              onClick={() => {
                dispatch(clearCompareByCategory(selectedCategory));
              }}
              className="text-light-theme-text-menu hover:text-dark-theme-text hover:bg-[#EB5757] 
                dark:text-dark-theme-border-hover hover:border-0 h-15 w-50 flex justify-center items-center
                border border-light-theme-border-active dark:border-dark-theme-border-color
                lg:text-[16px] leading-[21px] rounded-[8px] transition-transform duration-500 hover:cursor-pointer hover:shadow-[0_0_13px_0_rgba(23,32,49,0.4)] hover:scale-110"
            >
              Clear comparisons in this category
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ComparePage;
