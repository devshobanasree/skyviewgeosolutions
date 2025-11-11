import ContactUsBanner from '@/public/contact-us-banner.avif';
import SectionBanner from '../_components/shared/SectionBanner';
import SectionBreadCrumb from '../_components/shared/SectionBreadCrumb';
import ContactUsSection from './_components/ContactUsSection';
import GetInTouchSection from './_components/GetInTouchSection';
import SocialInfoCard from './_components/SocialInfoCard';

export default function ContactUsPage({
  params,
  searchParams,
}: {
  params: any;
  searchParams: any;
}) {
  return (
    <main className={''}>
      <SectionBanner
        heading="Let's Build Relationship"
        subHeading='Start the conversation to established good relationship and business'
        sectionImage='/contact-us-banner.avif'
        sectionName='Contact Us'
        image={ContactUsBanner}
        key={'contact-us-banner'}
      />

      <SectionBreadCrumb pathname='Contact Us' />

      <GetInTouchSection />

      <ContactUsSection />

      <SocialInfoCard />
    </main>
  );
}
