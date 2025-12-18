'use client';

import React from 'react';
import Image from 'next/image';
import { ProductType } from '@/types/CategoryType';
import CloseComponent from '@/components/UI/ShoppingCartIcons/CloseComponent';
import { toast } from 'sonner';
import { removeFromCompareByKey } from '@/lib/features/compare/compareSlice';
import { useDispatch } from 'react-redux';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AddOrNavToCartButton from '@/components/UI/AddOrNavToCartButton';
import FavoriteButton from '@/components/Products/FavoriteButton';
import { mapDetailsToSummary } from '@/lib/mappers';

interface CompareItemCardProps {
  product: ProductType;
  index?: number;
  disableOnce?: boolean;
  showSpecs?: boolean;
  differingSpecs?: ProductType[];
}

const CompareItemCard: React.FC<CompareItemCardProps> = ({
  product,
  index = 0,
  disableOnce = false,
  showSpecs,
  differingSpecs,
}) => {
  const imgSrc = `/${product.images?.[0] || 'placeholder.png'}`;

  const dispatch = useDispatch();

  const specList = [
    { key: 'capacity', label: 'Capacity' },
    { key: 'capacityAvailable', label: 'Capacity Available' },
    { key: 'screen', label: 'Screen' },
    { key: 'resolution', label: 'Resolution' },
    { key: 'processor', label: 'Processor' },
    { key: 'ram', label: 'RAM' },
    { key: 'camera', label: 'Camera' },
    { key: 'zoom', label: 'Zoom' },
    { key: 'cell', label: 'Cell' },
  ] as const;

  const handleRemove = () => {
    dispatch(
      removeFromCompareByKey({
        id: product.id,
        color: product.color,
        capacity: product.capacity,
      }),
    );
    toast(`${product.name} removed from compare`);
  };

  const differingKeys = React.useMemo(() => {
    if (!differingSpecs || differingSpecs.length < 2) return [];

    return specList
      .map((s) => s.key)
      .filter((key) => {
        const values = differingSpecs.map(
          (item) => item[key as keyof ProductType],
        );
        return new Set(values.map(String)).size > 1;
      });
  }, [differingSpecs]);

  const specsToShow =
    showSpecs ? specList : (
      specList.filter((s) => differingKeys.includes(s.key))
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
      className=" box-border
        border border-light-theme-border-color
        rounded-2xl
        dark:bg-item-bg dark:border-dark-theme-border-color
        transition-shadow duration-700
        hover:shadow-[0_3px_13px_0_rgba(23,32,49,0.4)]
        flex flex-col justify-center
      "
    >
      <button
        className="mt-3 mr-3 flex self-end justify-self-center cursor-pointer
        transition-transform duration-300 hover:scale-[1.4]"
        onClick={handleRemove}
      >
        <CloseComponent />
      </button>
      <Link
        href={`/products/${product.id}`}
        className="relative flex justify-center h-[130px] sm:h-[196px] "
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
      <h3 className="h-[42px] px-5 font-semibold text-[14px] leading-[21px] text-light-theme-text dark:text-text-light pt-[24px]">
        <Link
          href={`/products/${product.id}`}
          className="hover:underline hover:text-light-theme-btn-product-bg dark:hover:text-dark-theme-btn-hover"
        >
          {product.name}
        </Link>
      </h3>
      <div className="my-2 pt-[21px] px-5">
        <div className="flex gap-[8px]">
          <p className="font-extrabold text-[22px] leading-snug text-light-theme-text dark:text-text-light">
            ${product.priceDiscount}
          </p>
          <p className="font-semibold text-[22px] leading-snug text-light-theme-text-menu dark:text-text-gray line-through">
            ${product.priceRegular}
          </p>
        </div>
        <div className="border-b border-zinc-700 mt-2"></div>
      </div>
      <div className="grid grid-cols-1 text-sm">
        {specsToShow.map((spec) => {
          const raw = product[spec.key];
          const value =
            Array.isArray(raw) ? raw.join(' | ')
            : raw !== undefined && raw !== null ? String(raw)
            : '-';

          return (
            <div
              key={spec.key}
              className="flex  items-center py-1 px-5"
            >
              <span className="w-[100px] text-light-theme-text-menu dark:text-text-gray">
                {spec.label}
              </span>
              <span className="flex-1 text-right text-light-theme-text dark:text-text-light font-bold text-[12px]">
                {value}
              </span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-4 my-4 mx-5">
        <AddOrNavToCartButton product={mapDetailsToSummary(product)} />

        <FavoriteButton product={mapDetailsToSummary(product)} />
      </div>
    </motion.div>
  );
};

export default CompareItemCard;
