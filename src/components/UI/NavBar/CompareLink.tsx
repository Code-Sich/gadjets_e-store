// #region Imports
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import ScaleBlack from '@/components/UI/icons/Scale(Black).svg';
import ScaleWhite from '@/components/UI/icons/Scale(White).svg';
import Link from 'next/link';
import { CategoryName } from '@/types/CategoryName';
import { RootState } from '@/lib/store';
import classNames from 'classnames';

// #endregion

const CompareLink: React.FC = () => {
  const [isClient, setIsClient] = useState(false);
  const compareCount = useSelector(
    (state: RootState) => state.persisted.compare.items.length,
  );

  useEffect(() => {
    setIsClient(true);
  }, []);
  return (
    <>
      <Link
        href={`/${CategoryName.Compare}`}
        className="relative transition-all duration-500 hover:scale-[1.4]"
      >
        <Image
          width={20}
          height={20}
          src={ScaleWhite}
          alt="ScaleWhite"
          className="hidden dark:block cursor-pointer "
        />
        <Image
          width={20}
          height={20}
          src={ScaleBlack}
          alt="ScaleBlack"
          className="dark:hidden cursor-pointer "
        />
        {isClient && compareCount > 0 && (
          <span className="absolute bottom-2 left-3 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center  ">
            {compareCount > 9 ? '9+' : compareCount}
          </span>
        )}
      </Link>
    </>
  );
};

export default CompareLink;
