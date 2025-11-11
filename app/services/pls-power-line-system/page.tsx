import Button from '@/app/_components/shared/Button';
import SectionDescription from '@/app/_components/shared/SectionDescription';
import SectionHeading from '@/app/_components/shared/SectionHeading';
import SectionHeadingWrapper from '@/app/_components/shared/SectionHeadingWrapper';
import SectionWrapper from '@/app/_components/shared/SectionWrapper';
import { powerLineSystemLists, powerLineSystemSlides } from '@/constants';
import FeatureImageCarousel from '../_components/FeatureImageCrousel';
import FeaturesList from '../_components/FeaturesList';
import ServicePageBanner from '../_components/ServicePageBanner';

import ServiceBannerCover from '@/public/service-page-banner.avif';

export default function PLSPowerLineSystemPage({
  params,
  searchParams,
}: {
  params: { type: string };
  searchParams: URLSearchParams;
}) {
  return (
    <main className={'space-y-4 md:space-y-8 lg:space-y-12'}>
      <section className={'space-y-12'}>
        <ServicePageBanner
          imageUrl={'/service-page-banner.avif'}
          image={ServiceBannerCover}>
          PLS-Power Line System
        </ServicePageBanner>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <SectionHeadingWrapper>
            <SectionHeading>PLS-Power Line System</SectionHeading>

            <SectionDescription>
              Power Line System (PLS-CADD) is a software for the structural and
              electrical modeling of overhead power lines. It performs
              structural analysis of the line route, and the design of the
              structures and foundations. The software is used by power line
              engineers and designers to optimize the design of new power lines
              and to retrofit existing ones.
            </SectionDescription>

            <SectionDescription>
              We provide services for Power Line System (PLS-CADD) which
              includes:
            </SectionDescription>

            <SectionDescription>
              - Route Selection and Optimization
            </SectionDescription>
          </SectionHeadingWrapper>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-8'}>
        <SectionWrapper>
          <div className={'space-y-8 grid justify-center'}>
            <FeaturesList listItems={powerLineSystemLists} />

            <div className={'justify-self-center'}>
              <Button>Get a Quote</Button>
            </div>
          </div>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <FeatureImageCarousel slides={powerLineSystemSlides} />
        </SectionWrapper>
      </section>
    </main>
  );
}
