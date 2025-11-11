import { BsGlobeCentralSouthAsia } from 'react-icons/bs';

export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return (
    <div
      className={
        'h-screen flex bg-primary-100 items-center justify-center backdrop-blur-lg'
      }>
      <BsGlobeCentralSouthAsia className='size-16 fill-orange-400 animate-spin' />
    </div>
  );
}
