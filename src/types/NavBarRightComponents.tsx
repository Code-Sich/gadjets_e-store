import FavouritesLink from '@/components/UI/NavBar/FavouritesLink';
import ShoppingCartLink from '@/components/UI/NavBar/ShoppingCartLink';
import ThemeSwitcher from '@/components/UI/ThemeSwitcher';
import React from 'react';
import { CategoryName } from '@/types/CategoryName';
import Link from 'next/link';

export const Compare = () => {
  return (
    <Link
      href="/compare"
      className="text-black dark:text-white"
    >
      Compare
    </Link>
  );
};

export const NavBarRightComponents = [
  { id: CategoryName.Compare, element: <Compare /> },
  { id: 'theme', element: <ThemeSwitcher /> },
  { id: CategoryName.Favourites, element: <FavouritesLink /> },
  { id: CategoryName.Cart, element: <ShoppingCartLink /> },
];
