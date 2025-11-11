import 'animate.css';
import Image from 'next/image';
import Link from 'next/link';

import NotFoundCover from '@/public/not-found.avif';
import ImageGradient from './_components/shared/ImageGradient';

export default function NotFound() {
  return (
    <main className=''>
      <section className={'relative'}>
        <div className={'relative aspect-square lg:aspect-video'}>
          <Image
            src={'/not-found.avif'}
            alt={'not-found'}
            fill
            sizes='(max-width: 640px) 100vw, (max-width: 768px) 100vw, 728px'
            className='object-cover h-full w-full'
            placeholder='blur'
            blurDataURL={NotFoundCover.blurDataURL}
          />
        </div>
        {/* <div
          className={'absolute top-0 left-0 bg-secondary-800/50 w-full h-full'}
        /> */}
        <ImageGradient />

        <div className={'absolute w-full h-full top-0 left-0'}>
          <div
            className={
              'grid w-full h-full justify-items-center content-center justify-center px-4'
            }>
            <div
              className={
                'bg-white py-8 px-4 max-w-md text-center grid gap-y-2 lg:gap-y-4'
              }>
              <h1 className='text-3xl md:text-5xl xl:text-7xl font-black animate__animated animate__hinge'>
                404
              </h1>
              <h2
                className={
                  'md:text-3xl text-6xl font-bold animate__animated animate__fadeInUpBig'
                }>
                Not Found
              </h2>
              <p
                className={
                  'text-sm md:text-base font-medium animate__animated animate__fadeInUp'
                }>
                The page you are looking for no longer exists. Perhaps you can
                return back to the homepage and see if you can find what you are
                looking for.
              </p>

              <Link
                href={'/'}
                className={
                  'py-2 px-4 rounded-sm shadow-md bg-secondary-800 text-base text-white justify-self-center hover:shadow-lg hover:bg-green-600 transition duration-300 ease-in-out animate__animated animate__fadeInLeft'
                }>
                Go back
              </Link>
            </div>
          </div>
        </div>
        {/* <div className='absolute inset-0 flex flex-col items-center justify-center'>
          <h1 className='text-3xl font-bold'>404</h1>
          <p className='text-lg text-center'>
            The page you are looking for does not exist.
          </p>
        </div> */}
      </section>
    </main>
  );
}
