import Button from '@/app/_components/shared/Button';
import SectionHeading from '@/app/_components/shared/SectionHeading';
import SectionHeadingWrapper from '@/app/_components/shared/SectionHeadingWrapper';
import SectionSubHeading from '@/app/_components/shared/SectionSubHeading';
import SectionWrapper from '@/app/_components/shared/SectionWrapper';
import { ourValues } from '@/constants';
import { HiArrowRight } from 'react-icons/hi';

export default function OurValue() {
  return (
    <section
      className={'py-4 md:py-8 lg:py-16 space-y-4 md:space-y-8 lg:space-y-12'}>
      <SectionWrapper>
        <SectionHeadingWrapper>
          <SectionSubHeading>Our Value</SectionSubHeading>

          <SectionHeading>Why we are different.</SectionHeading>
        </SectionHeadingWrapper>

        <div
          className={
            'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 sm:gap-x-12 gap-x-4 px-4 sm:px-6 md:px-8 lg:px-12 lg:py-8'
          }>
          {ourValues.map((value, idx) => (
            <div key={value.id} className={'group'}>
              <div
                className={
                  'grid items-center gap-y-4 bg-white group-hover:bg-secondary-800 content-center justify-items-center p-4 text-center hover:-translate-y-4 shadow-md hover:shadow-lg rounded-md transition-all delay-150 duration-500 ease-in-out cursor-pointer border-b-4 border-orange-500'
                }>
                {idx === 1 && (
                  <span className={'bg-secondary-800 p-4'}>
                    <value.icon
                      className={'rotate-[225deg] size-14 text-white'}
                    />
                  </span>
                )}
                {idx === 0 && (
                  <span className={'bg-secondary-800 p-4'}>
                    <value.icon className={'size-14 stroke-1 text-white'} />
                  </span>
                )}
                {idx === 2 && (
                  <span className={'bg-secondary-800 p-4'}>
                    <value.icon className={'size-14  text-white'} />
                  </span>
                )}

                <h4
                  className={
                    'text-xl font-bold text-secondary-800 hover:text-white'
                  }>
                  {value.title}
                </h4>
                <p
                  className={
                    'text-sm font-semibold text-black hover:text-white'
                  }>
                  {value.description}
                </p>

                <div className={''}>
                  <Button
                    icon={<HiArrowRight />}
                    iconPosition='right'
                    isLink={true}
                    href='#'>
                    Learn more
                  </Button>
                </div>

                <div
                  className={
                    'justify-self-end p-4 opacity-0 group-hover:opacity-1 animate__animated animate__fadeInUp'
                  }>
                  {idx === 1 && (
                    <span>
                      <value.icon
                        className={
                          'rotate-[225deg] size-14 fill-white opacity-45'
                        }
                      />
                    </span>
                  )}
                  {idx === 0 && (
                    <span>
                      <value.icon
                        className={'size-14 stroke-1 text-white opacity-45'}
                      />
                    </span>
                  )}
                  {idx === 2 && (
                    <span>
                      <value.icon className={'size-14 fill-white opacity-45'} />
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
