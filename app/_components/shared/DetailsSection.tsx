import Button from '@/app/_components/shared/Button';
import SectionDescription from '@/app/_components/shared/SectionDescription';
import SectionHeading from '@/app/_components/shared/SectionHeading';
import SectionHeadingWrapper from '@/app/_components/shared/SectionHeadingWrapper';
import SectionSubHeading from '@/app/_components/shared/SectionSubHeading';
import Image from 'next/image';
import { HiArrowRight } from 'react-icons/hi2';
import SectionWrapper from './SectionWrapper';

export default function DetailsSection(props: DetailsSectionProps) {
  if (props.pageName === 'about_us') {
    return (
      <section>
        <SectionWrapper>
          <div
            className={
              'grid grid-cols-1 lg:grid-cols-2 gap-y-6 lg:gap-x-8 py-8'
            }>
            <div className={'relative self-center aspect-video details-cover'}>
              <Image
                src={props.imageUrl}
                alt='Group of construction worker wearing protective mask'
                fill
                sizes='(max-width: 1024px) 100vw, 1024px'
                className='object-cover w-full h-full'
                priority={true}
                placeholder='blur'
                blurDataURL={props.image.blurDataURL}
              />
            </div>

            <div className={'self-center grid justify-items-center space-y-8'}>
              <SectionHeadingWrapper>
                <SectionSubHeading>{props.subHeading}</SectionSubHeading>
                <SectionHeading>{props.heading}</SectionHeading>
                <SectionDescription>{props.description}</SectionDescription>
              </SectionHeadingWrapper>

              <div>
                <Button
                  iconPosition='right'
                  icon={<HiArrowRight />}
                  isLink
                  href={props.linkTo}>
                  {props.linkText}
                </Button>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </section>
    );
  }

  if (props.pageName === 'services') {
    return (
      <section>
        <SectionWrapper>
          <div
            className={
              'grid grid-cols-1 lg:grid-cols-2 gap-y-6 lg:gap-x-8 py-8'
            }>
            <div className={'self-center grid justify-items-center space-y-8'}>
              <SectionHeadingWrapper>
                <SectionSubHeading>{props.subHeading}</SectionSubHeading>
                {/* <div className={'grid gap-y-2 lg:gap-y-4'}> */}
                <SectionHeading>{props.heading}</SectionHeading>
                <SectionDescription>{props.description}</SectionDescription>
                {/* </div> */}
              </SectionHeadingWrapper>

              {/* <div>
              <Button
                iconPosition='right'
                icon={<HiArrowRight />}
                isLink
                href={props.linkTo}>
                {props.linkText}
              </Button>
            </div> */}
            </div>

            <div className={'relative self-center aspect-video details-cover'}>
              <Image
                src={props.imageUrl}
                alt='Group of construction worker wearing protective mask'
                fill
                sizes='(max-width: 1024px) 100vw, 1024px'
                className='object-cover w-full h-full'
                priority={true}
                placeholder='blur'
                blurDataURL={props.image.blurDataURL}
              />
            </div>
          </div>
        </SectionWrapper>
      </section>
    );
  }

  if (props.pageName === 'gallery') {
    return (
      <section>
        <SectionWrapper>
          <div
            className={
              'grid grid-cols-1 lg:grid-cols-2 gap-y-6 lg:gap-x-8 py-8'
            }>
            <div className={'relative self-center aspect-video details-cover'}>
              <Image
                src={props.imageUrl}
                alt='Group of construction worker wearing protective mask'
                fill
                sizes='(max-width: 1024px) 100vw, 1024px'
                className='object-cover w-full h-full'
                priority={true}
                placeholder='blur'
                blurDataURL={props.image.blurDataURL}
              />
            </div>

            <div className={'self-center grid justify-items-center space-y-8'}>
              <SectionHeadingWrapper>
                <SectionSubHeading>{props.subHeading}</SectionSubHeading>

                <SectionHeading>{props.heading}</SectionHeading>
                <SectionDescription>{props.description}</SectionDescription>
              </SectionHeadingWrapper>

              <div>
                <Button
                  iconPosition='right'
                  icon={<HiArrowRight />}
                  isLink
                  href={props.linkTo}>
                  {props.linkText}
                </Button>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </section>
    );
  }

  return <section>NO PROPS MATCH!!!</section>;

  // return (
  //   <section>
  //     <div className={'grid grid-cols-2 gap-x-8 py-8 px-8'}>
  //       <div className={'relative aspect-video details-cover'}>
  //         <Image
  //           src={
  //             'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/group-of-construction-worker-wearing-protective-mask-e1629118045232.jpg'
  //           }
  //           alt='Group of construction worker wearing protective mask'
  //           fill
  //           sizes='(max-width: 1024px) 100vw, 1024px'
  //           className='object-cover w-full h-full'
  //         />
  //       </div>

  //       <div className={'self-center grid justify-items-center space-y-8'}>
  //         <>
  //           <SectionSubHeading>Our Value</SectionSubHeading>
  //           <div className={'grid gap-y-2 lg:gap-y-4'}>
  //             <SectionHeading>Why we are different.</SectionHeading>
  //             <SectionDescription>
  //               We are a team of professionals who are dedicated to providing
  //               the best services to our clients. We have been in the industry
  //               for over 10 years and have worked on various projects. Our team
  //               is experienced and skilled in their respective fields. We are
  //               committed to delivering high-quality work and ensuring customer
  //               satisfaction.
  //             </SectionDescription>
  //           </div>
  //         </>

  //         <div>
  //           <Button iconPosition='right' icon={<HiArrowRight />} isLink href=''>
  //             Discover More
  //           </Button>
  //         </div>
  //       </div>
  //     </div>
  //   </section>
  // );
}
