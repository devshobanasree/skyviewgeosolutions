import Button from '@/app/_components/shared/Button';
import SectionDescription from '@/app/_components/shared/SectionDescription';
import SectionHeading from '@/app/_components/shared/SectionHeading';
import SectionHeadingWrapper from '@/app/_components/shared/SectionHeadingWrapper';
import SectionWrapper from '@/app/_components/shared/SectionWrapper';
import {
  aerialSateliteMappingLists,
  aerialSateliteMappingSlides,
  threeDModelingLists,
  threeDModelingSlides,
} from '@/constants';
import FeatureImageCarousel from '../_components/FeatureImageCrousel';
import FeaturesList from '../_components/FeaturesList';
import ServicePageBanner from '../_components/ServicePageBanner';

import ServiceBannerCover from '@/public/service-page-banner.avif';

export default function AerialSateliteMapping({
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
          Aerial & Satellite Mapping
        </ServicePageBanner>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <SectionHeadingWrapper>
            <SectionHeading>Aerial & Satellite Mapping Services</SectionHeading>

            <SectionDescription>
              We provide high-quality aerial & satellite mapping services for
              all types of projects. Our team of experts uses the latest
              technology to deliver accurate and detailed maps that meet your
              specific needs. Whether you need mapping for construction,
              agriculture, or any other industry, we can help. Contact us today
              to learn more about our services and how we can help you with your
              project.
            </SectionDescription>
          </SectionHeadingWrapper>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-8'}>
        <SectionWrapper>
          <div className={'space-y-8 grid justify-center'}>
            <FeaturesList listItems={aerialSateliteMappingLists} />

            {/* <div className={'justify-self-center'}>
              <Button>Get a Quote</Button>
            </div> */}
          </div>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <FeatureImageCarousel slides={aerialSateliteMappingSlides} />
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <SectionHeadingWrapper>
            <SectionHeading>3D City Model</SectionHeading>

            <SectionDescription>
              Skyview GeoSolutions helps its partners by creating high detailed
              3D city models for visualization, analysis, and planning. The
              typical scope of such project includes creating as-built 3D Model
              by digitizing 3D Buildings and ground surface features and
              delivering Solid 3D Model for smarter cities.
            </SectionDescription>
          </SectionHeadingWrapper>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <div className={'space-y-8 grid justify-center'}>
            <FeaturesList listItems={threeDModelingLists} />

            <div className={'justify-self-center'}>
              <Button isLink={true} href='/contact-us'>
                Get a Quote
              </Button>
            </div>
          </div>
        </SectionWrapper>
      </section>

      <section className={'px-4 md:px-0'}>
        <SectionWrapper>
          <FeatureImageCarousel slides={threeDModelingSlides} />
        </SectionWrapper>
      </section>
    </main>
  );
}
