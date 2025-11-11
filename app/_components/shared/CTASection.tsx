import CTABanner from '@/public/cta-banner.avif';
import 'animate.css';
import Image from 'next/image';
import { IoSendOutline } from 'react-icons/io5';
import Button from '../shared/Button';
import ImageGradient from './ImageGradient';
import SectionWrapper from './SectionWrapper';

export default function CTASection() {
  return (
    <section className=''>
      <div className={'relative'}>
        {/* BG Image */}
        <div className={'relative aspect-square lg:aspect-[18/9]'}>
          <Image
            src={'/cta-banner.avif'}
            alt='Construction crane tower in sun light beams on background of blue sky'
            fill
            sizes='(max-width: 1024px) 100vw, 1024px'
            className='object-cover w-full h-full'
            priority={true}
            placeholder='blur'
            blurDataURL={CTABanner.blurDataURL}
          />
        </div>

        {/* <div
          className={
            'absolute top-0 left-0 bg-primary-600/50 opacity-65 w-full h-full'
          }
        /> */}
        <ImageGradient />

        <div className={'absolute top-0 left-0 w-full h-full'}>
          <div className={'max-w-[85rem] mx-auto h-full w-full'}>
            <div className={'w-full h-full grid grid-cols-1 lg:grid-cols-2'}>
              <div
                className={
                  'grid gap-y-2 md:gap-y-4 lg:gap-y-8 content-center p-8'
                }>
                <h3
                  className={
                    'text-base sm:text-xl md:text-2xl lg:text-4xl xl:text-6xl font-black text-white animate__animated animate__bounceInLeft'
                  }>
                  Embark on Your Project Journey with Skyview Geosolutions.
                </h3>
                <p
                  className={
                    'text-xs sm:text-base md:text-xl lg:text-2xl font-semibold text-white animate__animated animate__bounceInLeft'
                  }>
                  Skyview Geosolutions enhances urban lifestyles and builds
                  community strength through innovative, sustainable
                  development.
                </p>
                <Button isLink={true} href='/contact-us'>
                  Get Started
                </Button>
              </div>
              <div className='hidden md:block'></div>
            </div>
          </div>
        </div>
      </div>

      {/* NEED HELP */}
      <div className={'bg-slate-950 py-16 px-8'}>
        <SectionWrapper>
          <div className={'grid grid-cols-1 lg:grid-cols-2 gap-4'}>
            <div className={'grid gap-y-4'}>
              <h3
                className={
                  'text-base sm:text-xl md:text-2xl lg:text-4xl xl:text-6xl font-black text-white'
                }>
                Need Help?
              </h3>
              <p
                className={
                  'text-white font-semibold text-xs sm:text-sm lg:text-lg xl:text-xl'
                }>
                Don&apos;t hesitate to contact us for more information about
                company or service
              </p>
            </div>
            <div className='justify-self-end self-center'>
              <Button
                iconPosition={'left'}
                icon={<IoSendOutline />}
                isLink={true}
                href='/contact-us'>
                Contact Us
              </Button>
              {/* <button
              className={
                'bg-green-500 rounded-md text-white font-semibold text-xs md:text-base px-4 py-2 justify-self-start inline-flex gap-x-2 items-center'
              }>
              <IoSendOutline className={'inline-block'} />
              Contact Us
            </button> */}
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}
