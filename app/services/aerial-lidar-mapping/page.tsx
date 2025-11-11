import Button from '@/app/_components/shared/Button';
import SectionDescription from '@/app/_components/shared/SectionDescription';
import SectionHeading from '@/app/_components/shared/SectionHeading';
import SectionHeadingWrapper from '@/app/_components/shared/SectionHeadingWrapper';
import SectionWrapper from '@/app/_components/shared/SectionWrapper';
import { aerialLiderMappingLists, aerialLiderMappingSlides } from '@/constants';
import FeatureImageCarousel from '../_components/FeatureImageCrousel';
import FeaturesList from '../_components/FeaturesList';
import ServicePageBanner from '../_components/ServicePageBanner';

import ServiceBannerCover from '@/public/service-page-banner.avif';

export default function AerialLidarMappingPage({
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
          Aerial LiDAR Mapping
        </ServicePageBanner>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <SectionHeadingWrapper>
            <SectionHeading>Aerial LiDAR Mapping</SectionHeading>

            <SectionDescription>
              LiDAR (Light Detection and Ranging) is a revolutionary aerial
              laser scanning technology that enables height data from the land
              to be captured quicker, accurately and cost-effectively.
            </SectionDescription>

            <SectionDescription>
              LiDAR is the most cost-effective method of capturing detailed
              height data both the ground and features on the ground. It is
              ideal for generating digital elevation models and contours.
              Mapping infrastructure such as power lines and corridors mapping
              for the proposed pipeline, railway and road routes.
            </SectionDescription>

            <SectionDescription>
              Skyview Geo Solutions provides a full range of LiDAR data
              processing services. We have experienced staff subjects to collect
              data to a rigorous quality control review process &mdash;
              including data density, terrain variation analysis, data anomaly
              filtering, review of 3D/perspective views and review against
              corresponding digital orthophotography (where available).
            </SectionDescription>
          </SectionHeadingWrapper>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-8'}>
        <SectionWrapper>
          <div className={'space-y-8 grid justify-center'}>
            <FeaturesList listItems={aerialLiderMappingLists} />

            <div className={'justify-self-center'}>
              <Button>Get a Quote</Button>
            </div>
          </div>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <FeatureImageCarousel slides={aerialLiderMappingSlides} />
        </SectionWrapper>
      </section>
    </main>
  );
}
