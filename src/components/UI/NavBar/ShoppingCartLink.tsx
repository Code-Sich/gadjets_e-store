'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import CartBlack from '@/components/UI/icons/Cart(Black).svg';
import CartWhite from '@/components/UI/icons/Cart(White).svg';
import { CategoryName } from '@/types/CategoryName';
import { useSelector } from 'react-redux';
import { RootState } from '@/lib/store';

interface Props {
  onClose?: () => void;
  fullWidth?: boolean;
}

const ShoppingCartLink: React.FC<Props> = ({ onClose, fullWidth = false }) => {
  const [isClient, setIsClient] = useState(false);
  const itemCount = useSelector((state: RootState) =>
    state.persisted.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  useEffect(() => {
    setIsClient(true);
  }, []);

  const baseClasses =
    fullWidth ?
      `flex justify-center items-center h-full w-full relative
        border-r border-t border-light-theme-border-color dark:border-dark-theme-border-color 
        after:absolute after:left-0 after:right-0 after:h-[2px] after:bg-light-theme-text-hover after:bottom-0
        after:scale-x-0 hover:after:scale-x-100 after:origin-bottom after:transition-transform after:duration-200 dark:after:bg-dark-theme-text`
    : '';
  return (
    <Link
      href={`/${CategoryName.Cart}`}
      onClick={onClose}
      className={baseClasses}
    >
      <div className="relative w-5 h-5 transition-all duration-500  hover:scale-[1.4]">
        <Image
          width={20}
          height={20}
          src={CartBlack}
          alt="CartBlack"
          className="dark:hidden"
        />
        <Image
          width={20}
          height={20}
          src={CartWhite}
          alt="CartWhite"
          className="hidden dark:block"
        />
        {isClient && itemCount > 0 && (
          <span className="absolute text-[10px] bottom-2 left-3 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
            {itemCount > 9 ? '9+' : itemCount}
          </span>
        )}
      </div>
    </Link>
  );
};

export default ShoppingCartLink;
