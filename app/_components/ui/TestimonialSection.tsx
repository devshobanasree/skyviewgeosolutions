import 'animate.css';
import SectionHeading from '../shared/SectionHeading';
import SectionHeadingWrapper from '../shared/SectionHeadingWrapper';
import SectionSubHeading from '../shared/SectionSubHeading';
import SectionWrapper from '../shared/SectionWrapper';
import TestimonialCard from './TestimonialCard';

export default function TestimonialSection() {
  return (
    <section
      className={
        'py-4 sm:py-4 md:py-8 lg:py-16 animate__animated animate__fadeInDownBig'
      }>
      <div>
        <SectionWrapper>
          <SectionHeadingWrapper>
            <SectionSubHeading>Testimonials</SectionSubHeading>
            <SectionHeading>What our clients say about us.</SectionHeading>
            {/* <SectionDescription>
              We have worked with many clients and we always like to hear what
              they have to say about us. Here are some of the testimonials from
              our clients.
            </SectionDescription> */}
          </SectionHeadingWrapper>

          <TestimonialCard />
        </SectionWrapper>
      </div>
    </section>
  );
}
