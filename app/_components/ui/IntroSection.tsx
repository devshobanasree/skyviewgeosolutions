import Image from 'next/image';
import { HiCheckCircle } from 'react-icons/hi2';
import ImageGradient from '../shared/ImageGradient';

const services = [
  {
    id: crypto.randomUUID(),
    name: 'Transportation',
  },
  {
    id: crypto.randomUUID(),
    name: 'Mining',
  },
  {
    id: crypto.randomUUID(),
    name: 'Utilities & Communication',
  },
  {
    id: crypto.randomUUID(),
    name: 'Forestry',
  },
  {
    id: crypto.randomUUID(),
    name: 'Oil & Gas',
  },
  {
    id: crypto.randomUUID(),
    name: 'Land Development',
  },
];

export default function IntroSection() {
  return (
    <section className={'relative'}>
      <div className={'grid grid-cols-4'}>
        <div className={'col-span-3'}>
          <div className={'aspect-square lg:aspect-[16/9] relative'}>
            <Image
              src={'/intro-cover.avif'}
              alt='experience-cover'
              fill
              sizes='(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 1780px'
              className='object-cover h-full w-full'
              priority
            />
            <ImageGradient />
          </div>
        </div>
        <div className={'col-span-1 bg-stone-800'}></div>
      </div>

      {/* absolute content */}
      <div className={'absolute top-0 left-0 w-full h-full'}>
        <div
          className={
            'max-w-[85rem] mx-auto w-full h-full animate__animated animate__fadeInRightBig'
          }>
          <div className={'grid grid-cols-2 w-full h-full'}>
            <div className={'hidden md:block md:col-span-1'}></div>
            <div
              className={
                'col-span-full md:col-span-1 grid content-center px-4 md:px-8 lg:px-10 xl:px-16'
              }>
              <div
                className={
                  'bg-secondary-900 w-full h-full p-4 sm:p-4 md:p-6 xl:p-8 grid gap-y-1 md:gap-y-2 lg:gap-y-4'
                }>
                <span className={'text-xs md:text-sm font-semibold text-white'}>
                  10 YEAR OF EXPERIENCE
                </span>
                <h4
                  className={
                    'text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-5xl font-black text-white'
                  }>
                  Transforming Visions into Reality.
                </h4>
                <p
                  className={
                    'text-xs sm:text-sm lg:text-base line-clamp-5 font-normal text-white'
                  }>
                  Skyview Geosolutions provides comprehensive and high-precision
                  solutions to clients across many business sectors. Our
                  strategy blends cutting-edge technology with our highly
                  competent and experienced workforce. This guarantees we
                  continually meet and exceed customer expectations.
                  Transforming visions into reality. Using modern geospatial
                  technology for accuracy and efficiency.
                </p>
                <ul>
                  {services.map((service) => (
                    <li
                      key={service.id}
                      className={'flex items-center gap-x-2'}>
                      <span>
                        <HiCheckCircle
                          className={'size-2 lg:size-4 text-white'}
                        />
                      </span>
                      <span
                        className={
                          'text-xs sm:text-sm lg:text-base font-normal text-white'
                        }>
                        {service.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
