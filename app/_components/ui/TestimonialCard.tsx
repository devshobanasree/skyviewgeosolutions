'use client';
import Image from 'next/image';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper core and required modules
import {
  A11y,
  Autoplay,
  Navigation,
  Pagination,
  Scrollbar,
} from 'swiper/modules';

// Import Swiper styles
import { testimonials } from '@/constants';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function TestimonialCard() {
  return (
    <div>
      <Swiper
        modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
        spaceBetween={20}
        slidesPerView={1.2}
        grabCursor={true}
        rewind={true}
        loop={true}
        draggable={true}
        edgeSwipeDetection={true}
        autoplay={{ delay: 2500, disableOnInteraction: true }}
        pagination={{ clickable: true }}
        breakpoints={{
          320: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          640: {
            slidesPerView: 1.5,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          1280: {
            slidesPerView: 3.5,
            spaceBetween: 20,
          },
        }}
        className='px-8 my-8'>
        {testimonials.map((testimonial) => (
          <SwiperSlide key={testimonial.id} className='my-16'>
            <div className={'bg-white p-6 rounded-lg shadow-md'}>
              <div className={'flex items-center'}>
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className={'w-12 h-12 rounded-full'}
                />
                <div className={'ml-4'}>
                  <span className={'font-semibold'}>{testimonial.name}</span>
                  <span className={'block text-sm text-gray-500'}>
                    {testimonial.title}
                  </span>
                </div>
              </div>
              <p className={'mt-4 text-sm line-clamp-4'}>
                {testimonial.message}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
