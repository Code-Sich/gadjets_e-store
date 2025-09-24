// #region Imports
import Image from 'next/image';
import React from 'react';

import ScaleBlack from '@/components/UI/icons/Scale(Black).svg';
import ScaleWhite from '@/components/UI/icons/Scale(White).svg';
import Link from 'next/link';
import { CategoryName } from '@/types/CategoryName';
// #endregion

const CompareLink: React.FC = () => {
  return (
    <>
      <Link href={`/${CategoryName.Compare}`}>
        <Image
          width={20}
          height={20}
          src={ScaleWhite}
          alt="ScaleWhite"
          className="hidden dark:block cursor-pointer transition-transform duration-500 hover:scale-[1.4]"
        />
        <Image
          width={20}
          height={20}
          src={ScaleBlack}
          alt="ScaleBlack"
          className="dark:hidden cursor-pointer transition-transform duration-500 hover:scale-[1.4]"
        />
      </Link>
    </>
  );
};

export default CompareLink;
