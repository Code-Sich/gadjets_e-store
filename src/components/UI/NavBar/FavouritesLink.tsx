'use client';

// #region Imports

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import FavouritesBlack from '@/components/UI/icons/Favourites(Black).svg';
import FavouritesWhite from '@/components/UI/icons/Favourites(White).svg';
import { CategoryName } from '@/types/CategoryName';
import { useSelector } from 'react-redux';
import { RootState } from '@/lib/store';

// #endregion

type Props = {
  onClose?: () => void;
  isBurger?: boolean;
};

const FavouritesLink: React.FC<Props> = ({ onClose, isBurger = false }) => {
  const [isClient, setIsClient] = useState(false);
  const favoritesCount = useSelector(
    (state: RootState) => state.persisted.favourites.items.length,
  );

  useEffect(() => {
    setIsClient(true);
  }, []);

  const baseClasses =
    isBurger ?
      `flex justify-center items-center h-full w-full relative
        border-r border-t border-light-theme-border-color dark:border-dark-theme-border-color 
        after:absolute after:left-0 after:right-0 after:h-[2px] after:bg-light-theme-text-hover after:bottom-0
        after:scale-x-0 hover:after:scale-x-100 after:origin-bottom after:transition-transform after:duration-200 dark:after:bg-dark-theme-text`
    : '';
  return (
    <Link
      href={`/${CategoryName.Favourites}`}
      className={baseClasses}
      onClick={onClose}
    >
      <div className="relative w-5 h-5 transition-all duration-500    hover:scale-[1.4]">
        <Image
          width={20}
          height={20}
          src={FavouritesBlack}
          alt="FavouritesBlack"
          className="dark:hidden"
        />

        <Image
          width={20}
          height={20}
          src={FavouritesWhite}
          alt="FavouritesWhite"
          className="hidden dark:block"
        />
        {isClient && favoritesCount > 0 && (
          <span className="absolute text-[10px]  bottom-2 left-3 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
            {favoritesCount > 9 ? '9+' : favoritesCount}
          </span>
        )}
      </div>
    </Link>
  );
};

export default FavouritesLink;
