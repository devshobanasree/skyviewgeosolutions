declare type DialogProps = {
  isShowing: boolean;
  setIsShowing: (isShowing: boolean) => void;
};

declare type StaticImageData = {
  src: string;
  height: number;
  width: number;
  blurDataURL?: string;
  blurWidth?: number;
  blurHeight?: number;
};

declare type SectionBannerProps = {
  heading: string;
  subHeading: string;
  sectionImage: string;
  sectionName: string;
  image: StaticImageData;
};

declare type SectionBreadCrumbProps = {
  pathname: string;
};

declare type SectionDescriptionProps = {
  children: React.ReactNode;
};

declare type SectionHeadingProps = {
  children: React.ReactNode;
};

declare type SectionSubHeadingProps = {
  children: React.ReactNode;
};

declare type SectionHeadingWrapperProps = {
  children: React.ReactNode;
};

declare type SectionWrapperProps = {
  children: React.ReactNode;
};

declare type DetailsSectionProps = {
  imageUrl: string;
  heading: string;
  description: string;
  subHeading: string;
  pageName: 'about_us' | 'services' | 'gallery';
  linkTo: string;
  linkText: string;
  image: StaticImageData;
};

declare type FeatureImageCarouselProps = {
  slides: {
    id: string;
    image: string;
  }[];
};

declare type FeaturesListProps = {
  listItems: {
    id: string;
    title: string;
  }[];
};

declare type ServicePageBannerType = {
  children: React.ReactNode;
  imageUrl: string;
  image: StaticImageData;
};

declare type FormInputsType = {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
};

declare type HeroCarouselCardProps = {
  carouselCard: {
    id: string;
    heading: string;
    subHeading: string;
    description: string;
    href: string;
    image: string;
  };
};
