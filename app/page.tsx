import CTASection from '@/app/_components/shared/CTASection';
import AboutUsSection from '@/app/_components/ui/AboutUsSection';
import FeaturedProjectSection from '@/app/_components/ui/FeaturedProjectSection';
import HeroSection from '@/app/_components/ui/HeroSection';
import IntroSection from '@/app/_components/ui/IntroSection';
import OurServicesSection from '@/app/_components/ui/OurServicesSection';
import TestimonialSection from '@/app/_components/ui/TestimonialSection';
import TrustedClientsSection from '@/app/_components/ui/TrustedClientsSection';

export default function Home() {
  return (
    <main className={''}>
      <HeroSection />
      <TrustedClientsSection />
      <OurServicesSection />
      <AboutUsSection />
      <IntroSection />
      <FeaturedProjectSection />
      <TestimonialSection />
      <CTASection />
    </main>
  );
}
