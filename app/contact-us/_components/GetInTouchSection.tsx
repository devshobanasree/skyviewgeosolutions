import SectionWrapper from '@/app/_components/shared/SectionWrapper';
import AboutGetInTouch from '@/public/get-in-touch.jpg';
import Image from 'next/image';
import Link from 'next/link';

export default function GetInTouchSection() {
  return (
    <section className={'py-16'}>
      <SectionWrapper>
        <div className={'grid grid-cols-1 lg:grid-cols-2 items-center'}>
          <div
            className={'p-4 md:p-6 lg:p-8 self-center grid gap-y-4 lg:gap-y-8'}>
            <div className={'grid gap-y-4'}>
              <h2
                className={
                  'text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-stone-900'
                }>
                Get in Touch
              </h2>
              <p className={'text-base md:text-lg lg:text-xl text-stone-800'}>
                We are here to help you with any queries you have. We will get
                back to you as soon as possible.
              </p>
            </div>

            <div className={'grid grid-cols-1 xl:grid-cols-2'}>
              <div
                className={'p-4 lg:p-8 grid gap-y-2 items-start content-start'}>
                <h4 className={'text-lg font-semibold'}>Headquarters</h4>
                <div className={'flex items-start gap-x-2'}>
                  <span>
                    {/* <HiMapPin /> */}
                    🛣️
                  </span>
                  <p className={'text-sm'}>
                    5/543-K Palayampudur (Near NH47 Roard)
                  </p>
                </div>
                <div className={'flex items-start gap-x-2'}>
                  <span>
                    {/* <HiMapPin /> */}
                    🏤
                  </span>
                  <p className={'text-sm'}>Pagahalli-636807 (PO)</p>
                </div>
                <div className={'flex items-start gap-x-2'}>
                  <span>
                    {/* <HiMapPin /> */}
                    🏢
                  </span>
                  <p className={'text-sm'}>Nallampalli(TK)</p>
                </div>
                <div className={'flex items-start gap-x-2'}>
                  <span>
                    {/* <HiMapPin /> */}
                    🏡
                  </span>
                  <p className={'text-sm'}>Dharmapuri(DT)</p>
                </div>
              </div>
              <div
                className={'p-4 lg:p-8 grid gap-y-2 items-start content-start'}>
                <h4 className={'text-lg font-semibold'}>Contact Information</h4>
                <div className={'flex items-center gap-x-2'}>
                  <span>
                    {/* <HiMail /> */}
                    📨
                  </span>

                  <Link
                    href={'mailto:skyviewgeosolutions@gmail.com'}
                    className='underline text-sm hover:no-underline'>
                    skyviewgeosolutions@gmail.com
                  </Link>
                </div>

                <div className={'flex items-center gap-x-2'}>
                  <span>
                    {/* <HiPhone /> */}
                    📞
                  </span>
                  <Link
                    href={'tel:+91 90366 29571'}
                    className='underline text-sm hover:no-underline'>
                    +91 90366 29571
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div
            className={'relative aspect-[2/1] xl:aspect-[14/9] details-cover'}>
            <Image
              src={'/get-in-touch.jpg'}
              alt={'get in touch'}
              fill={true}
              sizes='(max-width: 640px) 100vw, 640px'
              className='w-full h-full object-cover'
              priority={true}
              placeholder='blur'
              blurDataURL={AboutGetInTouch.blurDataURL}
            />
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
