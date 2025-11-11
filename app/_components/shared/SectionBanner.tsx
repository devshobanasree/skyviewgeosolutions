import Image from 'next/image';
import ImageGradient from './ImageGradient';

export default function SectionBanner(props: SectionBannerProps) {
  const { heading, subHeading, sectionImage, sectionName, image } = props;

  return (
    <section className={'relative'}>
      <div className={'relative aspect-square lg:aspect-[20/9]'}>
        <Image
          src={sectionImage}
          alt={sectionName}
          fill={true}
          sizes='(max-width: 640px) 100vw, 640px'
          className='w-full h-full object-cover'
          priority={true}
          placeholder='blur'
          blurDataURL={image.blurDataURL}
        />
      </div>

      {/* overlay */}
      <ImageGradient />

      {/* parallax */}
      <div className={'absolute top-0 left-0 z-20 w-full h-full'}>
        <div className={'max-w-[85rem] mx-auto w-full h-full'}>
          <div className={'w-full h-full grid grid-cols-5 content-center'}>
            <div
              className={
                'col-span-full grid gap-y-2 lg:gap-y-4 md:col-span-4 w-full h-full p-4 lg:p-8'
              }>
              <h1
                className={
                  'text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white'
                }>
                {heading}
              </h1>
              <p
                className={
                  'text-sm md:text-base lg:text-lg xl:text-2xl font-semibold text-white tracking-wide'
                }>
                {subHeading}
              </p>
            </div>
            <div className={'hidden md:block md:col-span-1 w-full h-full'} />
          </div>
        </div>
      </div>

      {/*  */}
      <h2
        className={
          'xs:text-[2em] sm:text-[3em] md:text-[4em] lg:text[6em] xl:text-[8em] font-black text-[#FFFFFF63] absolute right-0 bottom-0 tracking-normal'
        }>
        {sectionName}
      </h2>
    </section>
  );
}
