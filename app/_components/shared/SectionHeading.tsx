export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2
      className={
        'text-lg sm:text-xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-center text-stone-900'
      }>
      {children}
    </h2>
  );
}
