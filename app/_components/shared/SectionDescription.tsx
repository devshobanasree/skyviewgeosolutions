export default function SectionDescription({
  children,
}: SectionDescriptionProps) {
  return (
    <p
      className={
        'text-xs md:text-sm lg:text-base font-medium leading-relaxed text-center'
      }>
      {children}
    </p>
  );
}
