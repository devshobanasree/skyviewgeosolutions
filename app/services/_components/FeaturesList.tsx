import FeatureListItem from './FeatureListItem';

export default function FeaturesList({ listItems }: FeaturesListProps) {
  return (
    <ul className='grid grid-cols-2 items-center justify-items-start gap-4'>
      {listItems.map((item) => (
        <FeatureListItem key={item.id} text={item.title} />
      ))}
    </ul>
  );
}
