import { HiArrowRight } from 'react-icons/hi2';
import Button from '../shared/Button';

export default function HeroCarouselCard({
  carouselCard,
}: HeroCarouselCardProps) {
  const { heading, subHeading, description, href, image } = carouselCard;

  return (
    <div className={'absolute top-0 left-0 w-full h-full'}>
      <div className={'max-w-[85rem] mx-auto w-full h-full'}>
        <div
          className={
            'grid grid-cols-2 w-full h-full animate__animated animate__fadeInDown'
          }>
          <div
            className={
              'col-span-full md:col-span-1 w-full grid content-center justify-items-start gap-y-2 md:gap-y-4 px-4 lg:px-8'
            }>
            <span className='text-white font-medium lg:text-lg md:text-base text-sm'>
              {heading}
            </span>
            <h1
              className={
                'lg:text-6xl md:text-4xl text-white font-black text-2xl'
              }>
              {subHeading}
            </h1>
            <p className='text-white font-medium md:text-base line-clamp-3 lg:text-lg text-sm'>
              {description}
            </p>

            <Button href={href} iconPosition='right' icon={<HiArrowRight />}>
              Discover More
            </Button>
          </div>
        </div>
      </div>
      <div className={'col-span-1 w-full hidden md:block'}></div>
    </div>
  );
}
