import { featureProjects } from '@/constants';
import 'animate.css';
import Image from 'next/image';
import Button from '../shared/Button';
import SectionDescription from '../shared/SectionDescription';
import SectionHeading from '../shared/SectionHeading';
import SectionHeadingWrapper from '../shared/SectionHeadingWrapper';
import SectionSubHeading from '../shared/SectionSubHeading';
import SectionWrapper from '../shared/SectionWrapper';

export default function FeaturedProjectSection() {
  return (
    <section className={'space-y-12 py-4 sm:py-4 md:py-8 lg:py-16'}>
      <SectionWrapper>
        <SectionHeadingWrapper>
          <SectionSubHeading>Featured Project</SectionSubHeading>
          <SectionHeading>
            Turning Dreams into Reality with Skyview Geosolutions.
          </SectionHeading>
          <SectionDescription>
            Skyview Geosolutions turns dreams into reality through innovative
            urban development and sustainable community-building projects. We
            combine advanced technology with expertise to create vibrant,
            future-ready environments
          </SectionDescription>
        </SectionHeadingWrapper>

        <div
          className={
            'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-0 py-8'
          }>
          {featureProjects.map((project) => (
            <div key={project.id} className={''}>
              <div
                className={
                  'relative aspect-square cursor-pointer group transition-transform ease-out overflow-hidden'
                }>
                <Image
                  src={project.image2}
                  alt={project.title}
                  // width={1780}
                  // height={1780}
                  fill
                  sizes='(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 1780px'
                  priority={true}
                  className='object-cover w-full h-full group-hover:scale-110 transition'
                />
                <div
                  className={
                    'group-hover:absolute group-hover:h-full group-hover:w-full group-hover:bg-primary-200 transition-all duration-500 ease-in-out'
                  }>
                  <div
                    className={
                      'flex flex-col items-center justify-center h-full w-full gap-y-2'
                    }>
                    <h4 className={'text-2xl font-black text-white'}>
                      {project.heading}
                    </h4>
                    <p className={'text-sm text-center font-normal text-white'}>
                      {project.description}
                    </p>
                    <Button isLink={true} href='/gallery'>
                      View Project
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
