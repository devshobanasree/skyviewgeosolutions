'use client';

import Image from 'next/image';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// import modules
import {
  A11y,
  Autoplay,
  EffectCreative,
  EffectCube,
  EffectFade,
  Thumbs,
  Zoom,
} from 'swiper/modules';

// Import Swiper styles
import { heroCarousels } from '@/constants';
import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/effect-cube';
import 'swiper/css/effect-fade';
import ImageGradient from '../shared/ImageGradient';
import HeroCarouselCard from './HeroCarouselCard';

export default function HeroSection() {
  return (
    <section id='hero-section' className={'relative'}>
      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        modules={[
          Zoom,
          A11y,
          Autoplay,
          Thumbs,
          EffectCreative,
          EffectFade,
          EffectCube,
        ]}
        effect='fade'
        autoplay={{
          delay: 2500,
          disableOnInteraction: true,
        }}
        // creativeEffect={{
        //   prev: {
        //     shadow: true,
        //     translate: [0, 0, -400],
        //   },
        //   next: {
        //     translate: ['100%', 0, 0],
        //   },
        // }}
        cubeEffect={{
          shadow: true,
          slideShadows: true,
          shadowOffset: 20,
          shadowScale: 0.94,
        }}
        rewind={true}
        draggable={true}
        edgeSwipeDetection={true}
        loop={true}
        grabCursor={true}
        className='aspect-square lg:aspect-[20/9] relative'>
        {heroCarousels.map((carousel, idx) => (
          <SwiperSlide key={carousel.subHeading} className={'relative'}>
            <Image
              src={carousel.image}
              alt={`carousel${idx + 1}`}
              fill={true}
              sizes='(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 1780px'
              priority={true}
              className='object-cover object-top h-full w-full'
            />

            <ImageGradient />

            <HeroCarouselCard carouselCard={carousel} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
