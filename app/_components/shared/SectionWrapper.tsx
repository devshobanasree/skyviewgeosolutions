export default function SectionWrapper({ children }: SectionWrapperProps) {
  return <div className={'max-w-[85rem] mx-auto px-4'}>{children}</div>;
}
