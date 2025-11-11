export default function SectionSubHeading({
  children,
}: SectionSubHeadingProps) {
  return (
    <h4
      className={
        'text-xs md:text-sm lg:text-base font-semibold text-center uppercase text-secondary-700'
      }>
      {children}
    </h4>
  );
}
