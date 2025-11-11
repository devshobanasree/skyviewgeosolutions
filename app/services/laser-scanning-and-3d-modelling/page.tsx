import Button from '@/app/_components/shared/Button';
import SectionDescription from '@/app/_components/shared/SectionDescription';
import SectionHeading from '@/app/_components/shared/SectionHeading';
import SectionHeadingWrapper from '@/app/_components/shared/SectionHeadingWrapper';
import SectionWrapper from '@/app/_components/shared/SectionWrapper';
import { laserScanninglists, laserScanningslides } from '@/constants';
import FeatureImageCarousel from '../_components/FeatureImageCrousel';
import FeaturesList from '../_components/FeaturesList';
import ServicePageBanner from '../_components/ServicePageBanner';

import ServiceBannerCover from '@/public/service-page-banner.avif';

export default function LaserScanningAnd3dModellingPage({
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
          Laser Scanning & 3D Modelling
        </ServicePageBanner>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <SectionHeadingWrapper>
            <SectionHeading>Laser Scanning & 3D Modelling</SectionHeading>

            <SectionDescription>
              3D Laser Scanning combines controlled steering of laser beams with
              a laser rangefinder. By taking a distance measurement in every
              direction the scanner rapidly captures the surface shape of
              objects, buildings and landscapes. Skyview Geo Solutions is a
              leading 3D Laser Scanning modelling service provider to multiple
              industries in a cost effective and timely manner. Our skilled and
              experienced resources have the capability to create intelligent
              and non-intelligent as-built models from industries like oil and
              gas, construction, etc.
            </SectionDescription>
          </SectionHeadingWrapper>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-8'}>
        <SectionWrapper>
          <div className={'space-y-8 grid justify-center'}>
            <FeaturesList listItems={laserScanninglists} />

            <div className={'justify-self-center'}>
              <Button>Get a Quote</Button>
            </div>
          </div>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <FeatureImageCarousel slides={laserScanningslides} />
        </SectionWrapper>
      </section>
    </main>
  );
}
