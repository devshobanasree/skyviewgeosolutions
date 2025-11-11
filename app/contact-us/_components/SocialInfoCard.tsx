import {
  FaFacebook,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa6';

import SectionWrapper from '@/app/_components/shared/SectionWrapper';

export default function SocialInfoCard() {
  return (
    <section>
      <div className='mb-20 bg-stone-100 py-8 lg:py-16'>
        <SectionWrapper>
          <div className={'grid gap-y-2 md:gap-y-4 lg:gap-y-8'}>
            <h3
              className={
                'text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-stone-900 text-center'
              }>
              Follow our social network.
            </h3>
            <p
              className={
                'text-center font-semibold text-sm md:text-base lg:text-xl'
              }>
              Stay updated with our latest news and updates.
            </p>
            <div
              className={
                'flex items-center justify-center gap-x-2 md:gap-x-4 lg:gap-x-8 py-4'
              }>
              <FaFacebook
                className={
                  'size-4 lg:size-6 cursor-pointer hover:fill-blue-500 hover:stroke-white'
                }
              />
              <FaTwitter
                className={
                  'size-4 lg:size-6 cursor-pointer hover:fill-sky-500 hover:stroke-white'
                }
              />
              <FaYoutube
                className={
                  'size-4 lg:size-6 cursor-pointer hover:fill-red-500 hover:stroke-white'
                }
              />
              <FaLinkedinIn
                className={
                  'size-4 lg:size-6 cursor-pointer hover:fill-blue-700 hover:stroke-white'
                }
              />
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}
