import React from 'react';

import ThemeSwitcher from '@/components/UI/ThemeSwitcher';
// import ShoppingCartLink from '@/components/UI/NavBar/ShoppingCartLink';
// import FavouritesLink from '@/components/UI/NavBar/FavouritesLink';
import CategoriesMenu from '@/components/UI/NavBar/CategoriesMenu';
import dynamic from 'next/dynamic';
import CompareLink from '@/components/UI/NavBar/CompareLink';
// import { HydratedIcons } from './HydradetIcons';

const HydratedIcons = dynamic(
  () => import('./HydradetIcons').then((mod) => mod.HydratedIcons),
  {
    ssr: false,
    // 2. (Опціонально, але рекомендовано) Додаємо заглушку, щоб уникнути стрибка UI
    loading: () => <div className="h-16 w-24" />, // Заглушка з фіксованими розмірами
  },
);

// #endregion

type Props = {
  onClose: () => void;
};

const MenuHamburger: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="dark:bg-dark-theme-bg fixed inset-0 top-12 z-2 flex flex-col justify-between bg-white">
      <CategoriesMenu
        onClose={onClose}
        direction="col"
      />
      <div>
        <HydratedIcons onClose={onClose} />
      </div>
    </div>
  );
};

export default MenuHamburger;
