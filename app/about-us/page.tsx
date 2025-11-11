import AboutCompany from '@/public/about-company.webp';
import AboutUsBanner from '@/public/about-us-banner.avif';

import CTASection from '@/app/_components/shared/CTASection';
import DetailsSection from '@/app/_components/shared/DetailsSection';
import SectionBanner from '@/app/_components/shared/SectionBanner';
import SectionBreadCrumb from '@/app/_components/shared/SectionBreadCrumb';
import OurHistory from './_components/OurHistory';
import OurValue from './_components/OurValue';

export default function AboutUsPage({
  params,
  searchParams,
}: {
  params: any;
  searchParams: any;
}) {
  return (
    <main>
      <SectionBanner
        heading='We are here to help you achieve your goals effectively and efficiently.'
        subHeading='
       We are dedicated professionals at Skyview Geosolutions, committed to delivering the best services to our clients.'
        sectionImage='/about-us-banner.avif'
        sectionName='About Us'
        image={AboutUsBanner}
        key={'about-us-banner'}
      />

      <SectionBreadCrumb pathname='About Us' />

      <DetailsSection
        imageUrl={'/about-company.webp'}
        heading={
          'Dedicated to achieving superior quality and outstanding results.'
        }
        description={
          'We are a team of professionals who are dedicated to providing the best services to our clients. We have been in the industry for over 10 years and have worked on various projects. Our team is experienced and skilled in their respective fields. We are committed to delivering high-quality work and ensuring customer satisfaction.'
        }
        subHeading={'About Company'}
        pageName={'about_us'}
        linkTo={'/contact-us'}
        linkText={'Discover more'}
        image={AboutCompany}
      />

      <OurValue />

      <OurHistory />

      <CTASection />
    </main>
  );
}
