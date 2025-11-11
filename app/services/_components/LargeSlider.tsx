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
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/navigation';

// const slides = [
//   { id: 1, image: 'https://swiperjs.com/demos/images/nature-1.jpg' },
//   { id: 2, image: 'https://swiperjs.com/demos/images/nature-2.jpg' },
//   { id: 3, image: 'https://swiperjs.com/demos/images/nature-3.jpg' },
//   { id: 4, image: 'https://swiperjs.com/demos/images/nature-4.jpg' },
//   { id: 5, image: 'https://swiperjs.com/demos/images/nature-5.jpg' },
//   { id: 6, image: 'https://swiperjs.com/demos/images/nature-6.jpg' },
// ];
const slides = [
  { id: 1, image: 'https://vmapstech.com/wp-content/uploads/2020/06/O1.jpg' },
  { id: 2, image: 'https://vmapstech.com/wp-content/uploads/2020/06/P5.jpg' },
  { id: 3, image: 'https://vmapstech.com/wp-content/uploads/2020/06/P1.jpg' },
  { id: 4, image: 'https://vmapstech.com/wp-content/uploads/2020/06/O1.jpg' },
  { id: 5, image: 'https://vmapstech.com/wp-content/uploads/2020/06/P5.jpg' },
  { id: 6, image: 'https://vmapstech.com/wp-content/uploads/2020/06/P1.jpg' },
  { id: 7, image: 'https://vmapstech.com/wp-content/uploads/2020/06/O1.jpg' },
];

export default function LargeSlider() {
  return (
    <Swiper
      rewind={true}
      spaceBetween={20}
      slidesPerView={1}
      modules={[Zoom, A11y, Autoplay, Thumbs, EffectCreative, Navigation]}
      navigation={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: true,
      }}
      loop={true}
      grabCursor={true}
      className='my-16'>
      {slides.map((carouselImage, idx) => (
        <SwiperSlide
          key={carouselImage.id}
          className={'aspect-square lg:aspect-video relative w-full h-full'}>
          <Image
            src={carouselImage.image}
            alt={`carousel${idx + 1}`}
            fill={true}
            sizes='(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 1780px'
            priority={true}
            className='object-cover object-top h-full w-full'
          />

          <div
            className={
              'absolute top-0 left-0 bg-green-500/50 opacity-65 w-full h-full'
            }
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
