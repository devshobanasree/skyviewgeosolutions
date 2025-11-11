import ImageGradient from '@/app/_components/shared/ImageGradient';
import Image from 'next/image';

export default function ServicePageBanner(props: ServicePageBannerType) {
  const { children, imageUrl, image } = props;

  return (
    <div className={'relative aspect-[2/1] lg:aspect-[30/9]'}>
      <Image
        src={imageUrl}
        alt='Aerial LiDAR Mapping'
        fill
        sizes='(min-width: 640px) 640px, 100vw'
        className='object-center object-cover w-full h-full'
        placeholder='blur'
        blurDataURL={image.blurDataURL}
      />

      <ImageGradient />

      <h1 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-center text-white absolute grid content-center w-full h-full top-0 left-0'>
        {children}
      </h1>
    </div>
  );
}
