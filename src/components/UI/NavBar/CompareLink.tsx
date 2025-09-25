// #region Imports
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import ScaleBlack from '@/components/UI/icons/Scale(Black).svg';
import ScaleWhite from '@/components/UI/icons/Scale(White).svg';
import Link from 'next/link';
import { CategoryName } from '@/types/CategoryName';
import { RootState } from '@/lib/store';

// #endregion
type Props = {
  onClose?: () => void;
  isBurger?: boolean;
};
const CompareLink: React.FC<Props> = ({ onClose, isBurger = false }) => {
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
        className="transition-all duration-500 pt-1 hover:scale-[1.4]"
        onClick={onClose}
      >
        <button className="relative w-5 h-5">
          <Image
            width={20}
            height={20}
            src={ScaleWhite}
            alt="ScaleWhite"
            className="hidden dark:block cursor-pointer"
          />
          <Image
            width={20}
            height={20}
            src={ScaleBlack}
            alt="ScaleBlack"
            className="dark:hidden cursor-pointer"
          />
          {isClient && compareCount > 0 && (
            <span className="absolute text-[10px] pl-[1px] bottom-2 left-3 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center cursor-pointer ">
              {compareCount > 9 ? '9+' : compareCount}
            </span>
          )}
        </button>
      </Link>
    </>
  );
};

export default CompareLink;
