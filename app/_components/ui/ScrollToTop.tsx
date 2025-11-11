'use client';

import { FaRegArrowAltCircleUp } from 'react-icons/fa';

export default function ScrollToTop() {
  const handleGoTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className='text-right p-4 fixed right-0 bottom-0'>
      <button
        className='text-blue-500 bg-white rounded-full p-1 text-sm stroke-1 cursor-pointer hover:fill-blue-600 hover:text-blue-600 transition-colors duration-300 ease-in-out'
        onClick={handleGoTop}>
        <span className='sr-only'> Back to top</span>
        <span>
          <FaRegArrowAltCircleUp className='size-8' />
        </span>
      </button>
    </div>
  );
}
