import FavouritesLink from '@/components/UI/NavBar/FavouritesLink';
import ShoppingCartLink from '@/components/UI/NavBar/ShoppingCartLink';
import ThemeSwitcher from '@/components/UI/ThemeSwitcher';
import React from 'react';
import { CategoryName } from '@/types/CategoryName';
import CompareLink from '@/components/UI/NavBar/CompareLink';

export const NavBarRightComponents = [
  { id: CategoryName.Compare, element: <CompareLink /> },
  { id: 'theme', element: <ThemeSwitcher /> },
  { id: CategoryName.Favourites, element: <FavouritesLink /> },
  { id: CategoryName.Cart, element: <ShoppingCartLink /> },
];
