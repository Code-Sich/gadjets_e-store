'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCompare,
  removeFromCompareByKey,
} from '@/lib/features/compare/compareSlice';
import { RootState } from '@/lib/store';
import Image from 'next/image';
import ScaleBlack from '@/components/UI/icons/Scale(Black).svg';
import ScaleGrey from '@/components/UI/icons/Scale(Grey).svg';
import ScaleYellow from '@/components/UI/icons/Scale(Yellow).svg';
import { ProductType } from '@/types/CategoryType';
import { useGetProductByIdQuery } from '@/lib/features/api/apiSlice';

interface AddToCompareButtonProps {
  product: ProductType;
  onClick?: () => void;
  isCart: boolean;
}

const AddToCompareButton: React.FC<AddToCompareButtonProps> = ({
  product,
  onClick,
  isCart,
}) => {
  const dispatch = useDispatch();
  const items = useSelector(
    (state: RootState) => state.persisted.compare.items,
  );

  // Перевіряємо, чи товар вже в compare
  const existsInCompare = items.some(
    (i) =>
      i.id === product.id &&
      i.color === product.color &&
      i.capacity === product.capacity,
  );

  // @ts-expect-error TS2339: The “itemId” property does not exist in the “ProductType”
  const { data: fullProduct } = useGetProductByIdQuery(product.itemId, {
    skip: existsInCompare || !isCart,
  });

  const handleToggle = () => {
    if (existsInCompare) {
      dispatch(
        removeFromCompareByKey({
          id: product.id,
          color: product.color,
          capacity: product.capacity,
        }),
      );
    } else {
      const productToAdd = isCart && fullProduct ? fullProduct : product;
      dispatch(addToCompare(productToAdd));
    }
    onClick?.();
  };

  return (
    <>
      {!isCart ?
        <button
          onClick={handleToggle}
          className="
            bg-white dark:bg-gray-700
            p-2.5 rounded-full
            border border-light-theme-border-active dark:border-none
            hover:border-light-theme-text hover:cursor-pointer
            dark:hover:bg-dark-theme-border-hover dark:hover:border-dark-theme-border-color
            flex items-center justify-center
          "
        >
          <Image
            src={existsInCompare ? ScaleYellow : ScaleBlack}
            width={30}
            height={30}
            alt={existsInCompare ? 'Remove from compare' : 'Add to compare'}
            className="dark:hidden"
          />
          <Image
            src={existsInCompare ? ScaleYellow : ScaleGrey}
            width={30}
            height={30}
            alt={existsInCompare ? 'Remove from compare' : 'Add to compare'}
            className="hidden dark:block"
          />
        </button>
      : <button
          onClick={handleToggle}
          className="p-2 rounded transition flex items-center justify-center hover:scale-110 cursor-pointer"
        >
          <Image
            src={existsInCompare ? ScaleYellow : ScaleBlack}
            width={30}
            height={30}
            alt={existsInCompare ? 'Remove from compare' : 'Add to compare'}
            className="dark:hidden"
          />
          <Image
            src={existsInCompare ? ScaleYellow : ScaleGrey}
            width={30}
            height={30}
            alt={existsInCompare ? 'Remove from compare' : 'Add to compare'}
            className="hidden dark:block"
          />
        </button>
      }
    </>
  );
};

export default AddToCompareButton;
