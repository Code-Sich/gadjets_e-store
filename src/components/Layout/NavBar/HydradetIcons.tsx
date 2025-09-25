// src/components/UI/NavBar/HydratedIcons.tsx
'use client';

import { HydrationProvider } from '@/lib/HydrationProvider';
import { IconsSkeleton } from './IconsSkeleton';
import FavouritesLink from '@/components/UI/NavBar/FavouritesLink';
import ShoppingCartLink from '@/components/UI/NavBar/ShoppingCartLink';
import ThemeSwitcher from '@/components/UI/ThemeSwitcher';
import CompareLink from '@/components/UI/NavBar/CompareLink';

type IconsProps = {
  onClose?: () => void;
};

export function HydratedIcons({ onClose }: IconsProps) {
  return (
    <HydrationProvider loading={<IconsSkeleton />}>
      {/* Цей блок буде показано ПІСЛЯ гідратації */}

      <div
        className="border-light-theme-border-color dark:border-dark-theme-border-color 
          flex h-16 w-full items-center justify-between border-t
        "
      >
        <div
          className="relative after:bg-light-theme-text-hover dark:after:bg-dark-theme-text
          after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-bottom after:scale-x-0 after:transition-transform after:duration-200
        hover:after:scale-x-100
          w-full h-16 flex justify-center items-center 
          border-r border-light-theme-border-color dark:border-dark-theme-border-color"
        >
          <ThemeSwitcher />
        </div>

        <div
          className="w-full h-16 flex justify-center items-center
          relative after:bg-light-theme-text-hover dark:after:bg-dark-theme-text
          after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-bottom after:scale-x-0 after:transition-transform after:duration-200
        hover:after:scale-x-100
          "
        >
          <CompareLink
            isBurger
            onClose={onClose}
          />
        </div>
      </div>
      <div className="flex h-16 items-center justify-between">
        <FavouritesLink
          isBurger
          onClose={onClose}
        />
        <ShoppingCartLink
          fullWidth
          onClose={onClose}
        />
      </div>
    </HydrationProvider>
  );
}
