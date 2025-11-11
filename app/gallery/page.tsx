import CTASection from '@/app/_components/shared/CTASection';
import DetailsSection from '@/app/_components/shared/DetailsSection';
import SectionBanner from '@/app/_components/shared/SectionBanner';
import SectionBreadCrumb from '@/app/_components/shared/SectionBreadCrumb';
import FeaturedProjectSection from '@/app/_components/ui/FeaturedProjectSection';
import AboutGallery from '@/public/about-gallery.avif';
import GalleryBanner from '@/public/gallery-banner.avif';

export default function GalleryPage({
  params,
  searchParams,
}: {
  params: any;
  searchParams: any;
}) {
  return (
    <main className={''}>
      <SectionBanner
        heading='Latest Project'
        subHeading='
        Skyview Geo Solutions is your trusted partner for all your construction project needs. With our team of experts, we provide a wide range of services that can be tailored to your specific requirements.
        '
        sectionImage='/gallery-banner.avif'
        sectionName='Gallery'
        image={GalleryBanner}
        key={'gallery-banner'}
      />
      <SectionBreadCrumb pathname='Gallery' />

      <DetailsSection
        imageUrl={'/about-gallery.avif'}
        heading={'Listen better. Plan better. Build better.'}
        description={
          'We are committed to delivering high-quality work and ensuring customer satisfaction. We are dedicated to providing the best services to our clients. We have been in the industry for over 10 years and have worked on various projects.'
        }
        subHeading={'About Gallery'}
        pageName={'gallery'}
        linkTo={'#'}
        linkText={'Discover more'}
        image={AboutGallery}
      />

      <FeaturedProjectSection />
      <CTASection />
    </main>
  );
}
