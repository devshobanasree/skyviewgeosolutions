import SectionDescription from '@/app/_components/shared/SectionDescription';
import SectionHeading from '@/app/_components/shared/SectionHeading';
import SectionHeadingWrapper from '@/app/_components/shared/SectionHeadingWrapper';
import SectionSubHeading from '@/app/_components/shared/SectionSubHeading';
import SectionWrapper from '@/app/_components/shared/SectionWrapper';
import Image from 'next/image';
import { TbBulb } from 'react-icons/tb';

import OurJourney from '@/public/our-journey.avif';

export default function OurHistory() {
  return (
    <section className={''}>
      <SectionWrapper>
        <div
          className={
            'grid grid-cols-1 items-center md:grid-cols-2 px-4 bg-green-100'
          }>
          <div className={'relative aspect-square'}>
            <Image
              src={'/our-journey.avif'}
              alt='Construction crane against the blue sky'
              fill
              sizes='(max-width: 1024px) 100vw, 1024px'
              className='object-cover w-full h-full'
              priority={true}
              placeholder='blur'
              blurDataURL={OurJourney.blurDataURL}
            />
          </div>

          <div className={'px-8 py-8 grid gap-y-4 content-center'}>
            <SectionHeadingWrapper>
              <SectionSubHeading>Our History</SectionSubHeading>
              <SectionHeading>Our Journey</SectionHeading>
              <SectionDescription>
                We are a team of professionals who are dedicated to providing
                the best services to our clients. We have been in the industry
                for over 10 years and have worked on various projects. Our team
                is experienced and skilled in their respective fields. We are
                committed to delivering high-quality work and ensuring customer
                satisfaction.
              </SectionDescription>
            </SectionHeadingWrapper>

            <div className={'flex gap-x-2 p-2'}>
              <span className={'mt-1'}>
                <TbBulb
                  className={
                    'md:size-8 lg:size-16 stroke-1 stroke-orange text-orange-600'
                  }
                />
              </span>
              <div className={''}>
                <h4 className={'text-base md:text-lg xl:text-xl font-medium'}>
                  The Idea
                </h4>
                <p className={'text-xs md:text-sm lg:text-base font-normal'}>
                  To be the leading construction company in the industry and
                  provide the best services to our clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
