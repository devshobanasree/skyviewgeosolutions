import Button from '@/app/_components/shared/Button';
import SectionDescription from '@/app/_components/shared/SectionDescription';
import SectionHeading from '@/app/_components/shared/SectionHeading';
import SectionHeadingWrapper from '@/app/_components/shared/SectionHeadingWrapper';
import SectionWrapper from '@/app/_components/shared/SectionWrapper';
import { mobileMappingLists, mobileMappingSlides } from '@/constants';
import FeatureImageCarousel from '../_components/FeatureImageCrousel';
import FeaturesList from '../_components/FeaturesList';
import ServicePageBanner from '../_components/ServicePageBanner';

import ServiceBannerCover from '@/public/service-page-banner.avif';

export default function MobileMapping({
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
          Mobile Mapping
        </ServicePageBanner>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <SectionHeadingWrapper>
            <SectionHeading>Mobile Mapping</SectionHeading>

            <SectionDescription>
              Mobile mapping is an innovative mapping system, using
              vehicle-mounted LiDAR sensors, cameras and position/navigation to
              collect survey quality point data.
            </SectionDescription>

            <SectionDescription>
              At Skyview Geo Solutions, we are specialized in providing mapping
              services to the transportation vertical which helps the industry
              capture complete as-built infrastructure for expansion planning
              and maintenance.
            </SectionDescription>

            <SectionDescription>
              Railway corridor mapping and digitizing Railroad edges, Railway
              Platform, Break lines, Utilities, Signals, Power lines and
              Tunnels. Creating 3D Line Map for Road corridor from LiDAR Point
              Cloud data which included painted lines, Road edge, Kerb,
              Utilities, Signs and traffic signals to be mapped.
            </SectionDescription>
          </SectionHeadingWrapper>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-8'}>
        <SectionWrapper>
          <div className={'space-y-8 grid justify-center'}>
            <FeaturesList listItems={mobileMappingLists} />

            <div className={'justify-self-center'}>
              <Button>Get a Quote</Button>
            </div>
          </div>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <FeatureImageCarousel slides={mobileMappingSlides} />
        </SectionWrapper>
      </section>
    </main>
  );
}
