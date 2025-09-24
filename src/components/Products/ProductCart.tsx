import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { Category, Product } from '@/types/product';
import Link from 'next/link';
import { motion } from 'framer-motion';

import FavoriteButton from '@/components/Products/FavoriteButton';
import AddToCartButton from '@/components/Products/AddToCartButton';

import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import CloseComponent from '@/components/UI/ShoppingCartIcons/CloseComponent';
import {
  removeFromCompareByKey,
  toggleCompare,
} from '@/lib/features/compare/compareSlice';
import { CategoryName } from '@/types/CategoryName';
import AddToCompareButton from './AddToCompareButton';

interface ProductCartProps {
  product: Product;
  index?: number;
  disableOnce?: boolean;
  isCompare?: boolean;
}

const ProductCart = ({
  product,
  index = 0,
  disableOnce = false,
  isCompare = false,
}: ProductCartProps) => {
  const [isClient, setIsClient] = useState(false);
  const imgSrc = `/${product.image}`;

  const isInCart = useSelector((state: RootState) =>
    state.persisted.cart.items.some(
      (item) => item.productId === product.itemId,
    ),
  );

  const dispatch = useDispatch();

  useEffect(() => setIsClient(true), []);

  const renderSpecs = (
    specs: { label: string; value: string | string[] | number | Category }[],
  ) =>
    specs.map((spec) => (
      <div
        key={spec.label}
        className="flex justify-between items-center"
      >
        <span className="text-light-theme-text-menu dark:text-text-gray">
          {(
            product.category === CategoryName.Accessories &&
            spec.label === 'Screen'
          ) ?
            'Display size'
          : spec.label}
        </span>
        <span className="text-light-theme-text dark:text-text-light font-bold text-[12px] text-right">
          {Array.isArray(spec.value) ? spec.value.join(', ') : spec.value}
        </span>
      </div>
    ));
  const compareSpecs =
    isCompare ?
      [
        { label: 'Screen', value: product.screen ?? '—' },
        { label: 'Resolution', value: product.resolution ?? '—' },
        { label: 'Processor', value: product.processor ?? '—' },
        { label: 'RAM', value: product.ram ?? '—' },
        { label: 'Capacity', value: product.capacity ?? '—' },
        { label: 'Camera', value: product.camera ?? '—' },
        { label: 'Zoom', value: product.zoom ?? '—' },
        { label: 'Cell', value: product.cell ?? '—' },
      ]
    : [
        { label: 'Screen', value: product.screen ?? '—' },
        { label: 'Capacity', value: product.capacity ?? '—' },
        { label: 'RAM', value: product.ram ?? '—' },
      ];
  const existsInCompare = useSelector((state: RootState) =>
    state.persisted.compare.items.some(
      (i) =>
        i.id === product.id &&
        i.color === product.color &&
        i.capacity === product.capacity,
    ),
  );
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.42, 0, 0.58, 1],
        delay: index < 4 ? index * 0.15 : 0,
      }}
      viewport={{ once: !disableOnce, amount: 0.3 }}
      className="
        border border-light-theme-border-color group
        rounded-2xl
        dark:bg-item-bg dark:border-dark-theme-border-color
        transition-shadow duration-700
        hover:shadow-[0_3px_13px_0_rgba(23,32,49,0.4)]
      "
    >
      {/**
       * TODO in future check and try to fix, maybe delete from ProductCart
       */}
      {/* {!isCompare && (
        <div className="relative ">
          <div
            className="absolute top-0 right-0 cursor-pointer z-10 hover:scale-[1.2]
          opacity-0 group-hover:opacity-100 transition-all duration-500"
          >
            <AddToCompareButton
              // @ts-expect-error TS2740: Type mismatch Product & ProductType
              product={product}
              isCart={true}
            />
          </div>
        </div>
      )} */}
      {isCompare && (
        <div className="relative">
          <button
            onClick={() => {
              // @ts-expect-error TS2345: Type mismatch Product & ProductType
              dispatch(toggleCompare(product));

              if (existsInCompare) {
                toast(`${product.name} removed from compare`);
              } else {
                toast(`${product.name} added to compare`);
              }
            }}
            className="absolute top-3 right-3 cursor-pointer z-10 transition-transform duration-300 hover:scale-[1.4]"
          >
            <CloseComponent />
          </button>
        </div>
      )}

      <div className="p-8">
        <Link
          href={`/products/${product.itemId}`}
          className="relative flex justify-center h-[130px] sm:h-[196px]"
        >
          <Image
            src={imgSrc}
            style={{ objectFit: 'contain' }}
            width={208}
            height={196}
            alt={product.name}
            className="transition-transform duration-600 ease-in-out hover:scale-110"
          />
        </Link>

        <h3 className="h-[42px] font-semibold text-[14px] leading-[21px] text-light-theme-text dark:text-text-light pt-[24px]">
          <Link
            href={`/products/${product.itemId}`}
            className="hover:underline hover:text-light-theme-btn-product-bg dark:hover:text-dark-theme-btn-hover"
          >
            {product.name}
          </Link>
        </h3>

        <div className="my-2 pt-[21px]">
          <div className="flex gap-[8px]">
            <p className="font-extrabold text-[22px] leading-snug text-light-theme-text dark:text-text-light">
              ${product.price}
            </p>
            <p className="font-semibold text-[22px] leading-snug text-light-theme-text-menu dark:text-text-gray line-through">
              ${product.fullPrice}
            </p>
          </div>
          <div className="border-b border-zinc-700 mt-2"></div>
        </div>

        <div className="space-y-2 text-sm text-gray-400">
          {renderSpecs(compareSpecs)}
        </div>

        <div className="flex items-center gap-2 mt-4">
          {isClient && isInCart ?
            <Link
              href={`/${CategoryName.Cart}`}
              className="
                h-[35px] w-[80%] flex justify-center items-center
                bg-white text-[#333] border border-light-theme-border-color hover:border-light-theme-border-active
                dark:bg-gray-700 dark:text-text-light dark:border-none
                text-sm leading-[21px]
                rounded-[8px]
                transition-transform duration-500
                hover:shadow-[0_0_13px_0_rgba(23,32,49,0.4)]
                hover:cursor-pointer
                dark:hover:bg-dark-theme-border-hover
                hover:scale-105
              "
            >
              Already in cart
            </Link>
          : <AddToCartButton
              product={product}
              onClick={() => toast.success(`${product.name} add to cart!`)}
            />
          }
          <FavoriteButton product={product} />
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCart;
