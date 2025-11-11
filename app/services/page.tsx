import CTASection from '@/app/_components/shared/CTASection';
import DetailsSection from '@/app/_components/shared/DetailsSection';
import SectionBanner from '@/app/_components/shared/SectionBanner';
import SectionBreadCrumb from '@/app/_components/shared/SectionBreadCrumb';
import AboutServices from '@/public/our-services.jpg';
import ServicesBanner from '@/public/services.jpg';

export default function ServicesPage({
  params,
  searchParams,
}: {
  params: any;
  searchParams: any;
}) {
  return (
    <main className={''}>
      <SectionBanner
        heading='What we do'
        subHeading='
        We provide a range of services for remote sensing and 3D city modelling.
        '
        sectionImage='/services.jpg'
        sectionName='Services'
        image={ServicesBanner}
        key={'services-banner'}
      />
      <SectionBreadCrumb pathname='Services' />

      <DetailsSection
        imageUrl={'/our-services.jpg'}
        heading={'Our Services'}
        description={
          'We provide a range of services for remote sensing and 3D city modelling. Our team is experienced and skilled in their respective fields. We are committed to delivering high-quality work and ensuring customer satisfaction. We are dedicated to providing the best services to our clients. We have been in the industry for over 10 years and have worked on various projects. Our team is experienced and skilled in their respective fields. We are committed to delivering high-quality work and ensuring customer satisfaction.'
        }
        subHeading={'ABOUT SERVICE'}
        pageName={'services'}
        linkTo={'#'}
        linkText={'Discover more'}
        image={AboutServices}
      />

      <CTASection />
    </main>
  );
}
