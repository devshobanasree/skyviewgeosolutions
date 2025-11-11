export default function SectionHeadingWrapper({
  children,
}: SectionHeadingWrapperProps) {
  return (
    <div className={'grid gap-y-2 lg:gap-y-4 max-w-6xl mx-auto px-8 xl:px-0'}>
      {children}
    </div>
  );
}
