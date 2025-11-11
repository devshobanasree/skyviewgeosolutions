import Image from 'next/image';

import MapBG from '@/public/map_bg.png';
import OrganisationImage from '@/public/organization.avif';

export default function TrustedClientsSection() {
  return (
    <section className=''>
      <div className={'relative aspect-square lg:aspect-[22/9] bg-black'}>
        <Image
          src={'/map_bg.png'}
          alt='map-bg'
          className='object-contain w-full h-full'
          fill
          sizes='(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 100vw'
          priority={true}
          placeholder='blur'
          blurDataURL={MapBG.blurDataURL}
        />

        <div className={'absolute top-0 left-0 w-full h-full'}>
          <div className={'max-w-[85rem] mx-auto w-full h-full'}>
            <div className={'w-full h-full grid grid-cols-3 p-8'}>
              <div
                className={
                  'w-full h-full col-span-full lg:col-span-2 grid content-center'
                }>
                <div className={'grid gap-y-4 lg:gap-y-8 items-center'}>
                  <h2 className='text-xl md:text-2xl lg:text-4xl font-bold text-white'>
                    Trusted by 25,000+ world-class brands and organizations of
                    all sizes.
                  </h2>
                  <p className='text-sm md:text-base lg:text-lg font-semibold text-white'>
                    We have been trusted by some of the world&apos;s largest
                    organizations to deliver high-quality projects on time and
                    on budget. Our clients include Fortune 500 companies,
                    leading technology firms, and government agencies.
                  </p>

                  {/* Brand Logo */}
                  {/* <div
                    className={
                      'grid grid-cols-4 justify-self-center self-center items-center gap-4'
                    }>
                    {clientLogos.map((client) => (
                      <div key={client.id} className={'aspect-video'}>
                        <Image
                          src={`${client.logo}`}
                          alt='client-logo'
                          // fill
                          // sizes='(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 100vw'
                          width={150}
                          height={150}
                          style={{
                            width: '100%',
                            height: '100%',
                          }}
                          className='object-contain h-full w-full'
                          priority
                        />
                      </div>
                    ))}
                  </div> */}
                </div>
              </div>

              {/* Right part */}
              <div className={'col-span-1 h-full relative lg:block hidden'}>
                <div
                  className={
                    'bg-secondary-800 h-full w-full absolute top-4 rounded-md left-4 animate__animated animate__fadeInDownBig'
                  }
                />
                <Image
                  src={'/organization.avif'}
                  alt='clients-photo'
                  // width={1779}
                  // height={1000}
                  fill
                  sizes='(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 100vw'
                  className='rounded-lg object-cover w-full h-full z-10 animate__animated animate__fadeInDownBig'
                  priority={true}
                  placeholder='blur'
                  blurDataURL={OrganisationImage.blurDataURL}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
