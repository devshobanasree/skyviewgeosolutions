'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HiChevronRight, HiHome } from 'react-icons/hi2';
import SectionWrapper from './SectionWrapper';

export default function SectionBreadCrumb({
  pathname,
}: SectionBreadCrumbProps) {
  const pathName = usePathname();

  return (
    <div className={'px-4 py-4 bg-slate-200 '}>
      <SectionWrapper>
        <div className={'flex items-start w-full'}>
          <div className={'flex items-center gap-x-4'}>
            <div className={'flex items-center gap-x-1'}>
              <span>
                <HiHome className={'fill-primary-500 stroke-primary-500'} />
              </span>
              <Link href={'/'} className={'text-base font-medium'}>
                Home
              </Link>
            </div>
            <div className={'flex items-center gap-x-1'}>
              <span>
                <HiChevronRight
                  className={'fill-primary-500 stroke-primary-500'}
                />
              </span>
              <Link href={pathName} className={'text-base font-medium'}>
                {pathname}
              </Link>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
