'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';

import 'swiper/css';
import 'swiper/css/navigation';
import CompareItemCard from './CompareItemCard';
import { useSelector } from 'react-redux';
import { ProductType } from '@/types/CategoryType';
import { RootState } from '@/lib/store';

interface CompareSliderProps {
  title?: string;
  showSpecs: boolean;
  differingSpecs?: ProductType[];
}

export default function CompareList({
  title,
  showSpecs,
  differingSpecs,
}: CompareSliderProps) {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);

  const compareItems = useSelector(
    (state: RootState) => state.persisted.compare.items,
  ) as ProductType[];

  const filteredItems =
    title ?
      compareItems.filter((item: ProductType) => item.category === title)
    : compareItems;

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getSlidesPerView = (width: number) => {
    if (width >= 1200) return 4;
    if (width >= 990) return 3;
    if (width >= 640) return 2;
    return 1;
  };

  const shouldShowNavButtons =
    filteredItems.length > getSlidesPerView(windowWidth);

  if (filteredItems.length === 0) return null;

  const normalizeTitle =
    title!.slice(0, 1).toUpperCase() + title!.slice(1).toLowerCase();

  return (
    <div className="w-full relative pb-10 sm:pb-12 lg:pb-16">
      <div className="flex flex-row justify-between pr-7 pb-4 text-light-theme-text dark:text-dark-theme-text gap-10">
        <motion.h2
          className="font-extrabold text-[22px] sm:text-[32px] sm:leading-[41px] leading-[1.4] sm:tracking-[-0.01em] tracking-normal"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.3, ease: [0.42, 0, 0.58, 1] }}
        >
          {normalizeTitle}
        </motion.h2>

        <div className="flex flex-row gap-6">
          {shouldShowNavButtons && (
            <>
              <button
                ref={prevRef}
                className={`group p-2 flex justify-center items-center border border-light-theme-border-active
                  dark:border-product-add-btn-selected dark:bg-product-add-btn-selected dark:hover:border-text-gray
                  dark:hover:bg-dark-theme-border-hover w-8 h-8 rounded-full hover:border-light-theme-text 
                  ${isBeginning ? 'cursor-not-allowed opacity-20' : 'cursor-pointer '}`}
                disabled={isBeginning}
              >
                <svg
                  className="h-5 w-5 text-light-theme-text dark:text-dark-theme-text"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M10.0002 11.9999L6 7.99971L10.0025 3.99719"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                ref={nextRef}
                className={`group p-2 flex justify-center items-center border border-light-theme-border-active
                  dark:border-product-add-btn-selected dark:bg-product-add-btn-selected dark:hover:border-text-gray
                  dark:hover:bg-dark-theme-border-hover w-8 h-8 rounded-full hover:border-light-theme-text 
                  ${isEnd ? 'cursor-not-allowed opacity-20' : 'cursor-pointer '}`}
                disabled={isEnd}
              >
                <svg
                  className="h-5 w-5 text-light-theme-text dark:text-dark-theme-text"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M5.99984 4.00012L10 8.00029L5.99748 12.0028"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="w-full">
        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          loop={false}
          onBeforeInit={(swiper) => {
            if (prevRef.current && nextRef.current) {
              // @ts-expect-error: Swiper types don't know about refs
              swiper.params.navigation.prevEl = prevRef.current;
              // @ts-expect-error: Swiper types don't know about refs
              swiper.params.navigation.nextEl = nextRef.current;
            }
          }}
          onInit={(swiper) => {
            swiper.navigation.init();
            swiper.navigation.update();
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onSlideChange={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            990: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
          className="multiple-slide-carousel"
        >
          {filteredItems.map((product, idx) => (
            <SwiperSlide
              key={`${product.id}-${product.color}-${product.capacity}`}
            >
              <CompareItemCard
                product={product}
                index={idx}
                showSpecs={showSpecs}
                differingSpecs={filteredItems}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
