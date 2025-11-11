import SectionWrapper from '@/app/_components/shared/SectionWrapper';
import ContactUsForm from './ContactUsForm';
import ContactUsFormMap from './ContactUsFormMap';

export default function ContactUsSection() {
  return (
    <section className={'pb-16'}>
      <SectionWrapper>
        <div className={'grid grid-cols-1 lg:grid-cols-2'}>
          <ContactUsForm />

          <ContactUsFormMap />
        </div>
      </SectionWrapper>
    </section>
  );
}
