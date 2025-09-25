'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import { ProductType } from '@/types/CategoryType';
import { CategoryName } from '@/types/CategoryName';
import SelectArrow from '@/components/UI/SelectArrow';
import {
  clearCompare,
  clearCompareByCategory,
} from '@/lib/features/compare/compareSlice';
import CategoryHeader from '@/components/UI/CategoryHeader';
import ActionButton from '@/components/UI/ActionButton';
import CompareList from './CompareList';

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

  const availableCategories = Object.keys(itemsByCategory).filter(
    (cat) => itemsByCategory[cat as CategoryName].length > 0,
  ) as CategoryName[];

  useEffect(() => {
    if (!selectedCategory && availableCategories.length > 0) {
      setSelectedCategory(availableCategories[0]);
    } else if (
      selectedCategory &&
      (!itemsByCategory[selectedCategory] ||
        itemsByCategory[selectedCategory].length === 0)
    ) {
      setSelectedCategory(availableCategories[0] || '');
    }
  }, [selectedCategory, itemsByCategory, availableCategories]);

  if (!mounted) return null;

  const productTypes =
    selectedCategory && itemsByCategory[selectedCategory] ?
      itemsByCategory[selectedCategory]
    : [];

  const hasProducts = productTypes.length > 0;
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
    <div className="pt-6 px-4 sm:px-8 ">
      <CategoryHeader
        categoryName={CategoryName.Compare}
        total={productTypes.length}
      />

      {hasProducts && (
        <>
          {/* Вибір категорії */}
          <div className="flex justify-between ">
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
            <div className="flex sm:gap-4 flex-col sm:flex-row gap-2 pt-9 sm:justify-center sm:items-center sm:pt-9">
              <button
                onClick={() => dispatch(clearCompare())}
                className="p-1 flex justify-center items-center
            bg-light-theme-btn-product-bg text-white
            dark:bg-product-add-btn dark:text-text-light
            text-sm leading-[21px]
            rounded-[6px]
            transition-transform duration-500
            hover:shadow-[0_0_13px_0_rgba(23,32,49,0.4)]
            hover:cursor-pointer
            dark:hover:bg-dark-theme-btn-hover
            hover:scale-110
"
              >
                Clear all
              </button>

              <button
                onClick={() => {
                  dispatch(clearCompareByCategory(selectedCategory));
                }}
                className="p-1 flex justify-center items-center
            bg-light-theme-btn-product-bg text-white
            dark:bg-product-add-btn dark:text-text-light
            text-sm leading-[21px]
            rounded-[6px]
            transition-transform duration-500
            hover:shadow-[0_0_13px_0_rgba(23,32,49,0.4)]
            hover:cursor-pointer
            dark:hover:bg-dark-theme-btn-hover
            hover:scale-110
"
              >
                Clear category
              </button>
            </div>
          </div>
          {/* Слайдер порівняння */}
          <CompareList title={selectedCategory} />
        </>
      )}
    </div>
  );
};

export default ComparePage;
