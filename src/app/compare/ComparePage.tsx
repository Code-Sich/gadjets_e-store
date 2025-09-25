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
  const [showSpecs, setShowSpecs] = useState(true);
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
          <div className="flex items-center mb-2 sm:mb-6 justify-between ">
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
                focus:outline-none focus:ring-2 focus:ring-light-theme-border-active
                dark:border-dark-theme-btn-selected"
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
              <SelectArrow isCompare />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-4 mt-12">
              {[
                {
                  label: 'Show All',
                  value: true,
                  onClick: () => setShowSpecs(true),
                  isToggle: true,
                },
                {
                  label: 'Show Differences',
                  value: false,
                  onClick: () => setShowSpecs(false),
                  isToggle: true,
                },
                { label: 'Clear all', onClick: () => dispatch(clearCompare()) },
                {
                  label: 'Clear category',
                  onClick: () =>
                    dispatch(clearCompareByCategory(selectedCategory)),
                },
              ].map((btn) => (
                <button
                  key={btn.label}
                  onClick={btn.onClick}
                  className={`flex justify-center items-center w-20 h-10 text-sm leading-[21px] rounded-[6px]
        transition-transform duration-500 hover:shadow-[0_0_13px_0_rgba(23,32,49,0.4)] hover:cursor-pointer hover:scale-110
        ${
          btn.isToggle ?
            showSpecs === btn.value ?
              'bg-light-theme-btn-product-bg text-white dark:bg-product-add-btn dark:text-text-light'
            : 'border border-light-theme-border-active dark:border-product-add-btn-selected text-light-theme-text dark:text-text-light'
          : 'bg-light-theme-btn-product-bg text-white dark:bg-product-add-btn dark:text-text-light'
        }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
          <CompareList
            title={selectedCategory}
            showSpecs={showSpecs}
            differingSpecs={productTypes}
          />
        </>
      )}
    </div>
  );
};

export default ComparePage;
