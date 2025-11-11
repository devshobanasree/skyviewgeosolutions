'use client';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// import modules
import {
  A11y,
  Autoplay,
  EffectCreative,
  Navigation,
  Thumbs,
  Zoom,
} from 'swiper/modules';

// Import Swiper styles
import ImageGradient from '@/app/_components/shared/ImageGradient';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/navigation';

export default function FeatureImageCarousel({
  slides,
}: FeatureImageCarouselProps) {
  return (
    <Swiper
      rewind={true}
      spaceBetween={20}
      slidesPerView={1}
      modules={[Zoom, A11y, Autoplay, Thumbs, EffectCreative, Navigation]}
      // effect='creative'
      navigation={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: true,
      }}
      breakpoints={{
        320: {
          slidesPerView: 1.2,
          spaceBetween: 10,
        },
        480: {
          slidesPerView: 1.3,
          spaceBetween: 10,
        },
        576: {
          slidesPerView: 1.4,
          spaceBetween: 10,
        },
        640: {
          slidesPerView: 1.5,
          spaceBetween: 10,
        },
        768: {
          slidesPerView: 1.6,
          spaceBetween: 20,
        },
        992: {
          slidesPerView: 1.8,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
      }}
      loop={true}
      grabCursor={true}
      className='relative w-full h-full my-16'>
      {slides.map((carouselImage, idx) => (
        <SwiperSlide
          key={carouselImage.id}
          className={'relative lg:aspect-[16/9] aspect-square'}>
          <Image
            src={carouselImage.image}
            alt={`carousel${idx + 1}`}
            fill={true}
            sizes='(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 1780px'
            priority={true}
            className='object-cover object-top h-full w-full'
          />

          <ImageGradient />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
