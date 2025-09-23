'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCompare } from '@/lib/features/compare/compareSlice';
import { RootState } from '@/lib/store';
import { ProductType } from '@/types/CategoryType';

interface AddToCompareButtonProps {
  product: ProductType;
  onClick?: () => void;
}

const AddToCompareButton: React.FC<AddToCompareButtonProps> = ({
  product,
  onClick,
}) => {
  const dispatch = useDispatch();
  const items = useSelector(
    (state: RootState) => state.persisted.compare.items,
  );

  const isAdded = items.some(
    (i) =>
      i.id === product.id &&
      i.color === product.color &&
      i.capacity === product.capacity,
  );

  const handleAddToCompare = () => {
    if (!isAdded) {
      dispatch(addToCompare(product));
      onClick?.();
    }
  };

  return (
    <button
      onClick={handleAddToCompare}
      disabled={isAdded}
      className={`px-4 py-2 rounded transition ${
        isAdded ?
          'bg-gray-400 text-white cursor-not-allowed'
        : 'bg-blue-500 text-white hover:bg-blue-600'
      }`}
    >
      {isAdded ? 'Вже додано' : 'Додати до порівняння'}
    </button>
  );
};

export default AddToCompareButton;
