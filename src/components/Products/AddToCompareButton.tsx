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
import { useGetProductByIdQuery } from '@/lib/features/api/apiSlice';
import { toast } from 'sonner';
import { ProductType } from '@/types/CategoryType';

interface AddToCompareButtonProps {
  product: ProductType;
  onClick?: () => void;
  isCart?: boolean;
}

const AddToCompareButton: React.FC<AddToCompareButtonProps> = ({
  product,
  onClick,
  isCart,
}) => {
  const dispatch = useDispatch();

  const existsInCompare = useSelector((state: RootState) =>
    state.persisted.compare.items.some(
      (i) =>
        i.id === product.id &&
        i.color === product.color &&
        i.capacity === product.capacity,
    ),
  );

  const { data: fullProduct } = useGetProductByIdQuery(product.itemId, {
    skip: !isCart,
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
      toast(`${product.name} removed from compare`);
    } else {
      dispatch(addToCompare(product));
      toast(`${product.name} added to compare`);
    }
    onClick?.();
  };

  const Icon = existsInCompare ? ScaleYellow : ScaleBlack;
  const IconDark = existsInCompare ? ScaleYellow : ScaleGrey;

  return (
    <button
      onClick={handleToggle}
      className={
        !isCart ?
          'bg-white dark:bg-gray-700 p-2.5 rounded-full border border-light-theme-border-active dark:border-none hover:border-light-theme-text hover:cursor-pointer dark:hover:bg-dark-theme-border-hover dark:hover:border-dark-theme-border-color flex items-center justify-center'
        : 'p-2 rounded transition flex items-center justify-center hover:scale-110 cursor-pointer'
      }
    >
      <Image
        src={Icon}
        width={30}
        height={30}
        alt={existsInCompare ? 'Remove from compare' : 'Add to compare'}
        className={
          !isCart ?
            'dark:hidden transition-all duration-300 hover:scale-[1.2]'
          : 'dark:hidden'
        }
      />
      <Image
        src={IconDark}
        width={30}
        height={30}
        alt={existsInCompare ? 'Remove from compare' : 'Add to compare'}
        className={
          !isCart ?
            'hidden dark:block transition-all duration-300 hover:scale-[1.2]'
          : 'hidden dark:block'
        }
      />
    </button>
  );
};

export default AddToCompareButton;
