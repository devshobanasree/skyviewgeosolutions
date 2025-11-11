import { ourServices } from '@/constants';
import Link from 'next/link';
import SectionDescription from '../shared/SectionDescription';
import SectionHeading from '../shared/SectionHeading';
import SectionHeadingWrapper from '../shared/SectionHeadingWrapper';
import SectionWrapper from '../shared/SectionWrapper';

export default function OurServicesSection() {
  return (
    <section className={'px-4 md:px-4 py-4 sm:py-4 md:py-8 lg:py-16'}>
      <SectionWrapper>
        <SectionHeadingWrapper>
          <SectionHeading>
            <span className='text-secondary-800'>Our</span> Services
          </SectionHeading>
          <SectionDescription>
            We offer a range of services to help you get started with your
            project. we can help you with everything from design to development.
          </SectionDescription>
        </SectionHeadingWrapper>

        <div
          className={
            'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-x-8 animate__animated animate__bounceInUp mt-8'
          }>
          {ourServices.map((service) => (
            <div
              key={service.id}
              className='group relative cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:mx-auto sm:max-w-sm sm:rounded-lg sm:px-10'>
              <span className='absolute top-10 z-0 h-20 w-20 rounded-full bg-secondary-800 transition-all duration-300 group-hover:scale-[20]'></span>
              <div className='relative z-10 mx-auto max-w-md'>
                <span className='grid h-20 w-20 place-items-center rounded-full bg-secondary-800 hover:bg-white transition-all duration-300'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 24 24'
                    strokeWidth='1.5'
                    stroke='currentColor'
                    className='h-10 w-10 text-white hover:text-secondary-800 transition-all'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z'
                    />
                  </svg>
                </span>
                <h3 className='mt-6 text-2xl font-semibold leading-7 text-gray-900 group-hover:text-white'>
                  {service.title}
                </h3>
                <div className='space-y-6 pt-5 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90'>
                  <p className={'line-clamp-6'}>{service.description}</p>
                </div>
                <div className='pt-5 text-base font-semibold leading-7'>
                  <p>
                    <Link
                      href='#'
                      className='text-secondary-800 transition-all duration-300 group-hover:text-white'>
                      Read the docs &rarr;
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
