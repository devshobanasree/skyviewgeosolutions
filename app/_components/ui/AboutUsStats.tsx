'use client';

import CountUp from 'react-countup';

export default function AboutUsStats() {
  return (
    <div
      className={
        'grid grid-cols-1 justify-items-center md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-x-4 mt-6 md:mt-10 lg:mt-20'
      }>
      <div>
        <h3 className='text-7xl font-bold'>
          <span className='bg-gradient-to-r from-fuchsia-600 to-blue-600 bg-clip-text text-transparent'>
            <CountUp
              end={10}
              duration={20}
              redraw={true}
              useIndianSeparators={true}
              startVal={0}
              startOnMount={true}
              smartEasingAmount={1}
              start={0}
              delay={2}
              // easingFn={(t, b, c, d) => {
              //   return c * (t /= d) * t + b;
              // }}

              className=''
            />
            +
          </span>
        </h3>
        <p className='mt-4 text-xl font-medium text-gray-900'>
          Years in business
        </p>
        <p className='mt-0.5 text-base text-gray-500'>
          Creating the successful path
        </p>
      </div>

      <div>
        <h3 className='text-7xl font-bold'>
          <span className='bg-gradient-to-r from-fuchsia-600 to-blue-600 bg-clip-text text-transparent'>
            <CountUp
              end={4821}
              duration={20}
              redraw={true}
              useIndianSeparators={true}
              startVal={0}
              startOnMount={true}
              smartEasingAmount={1}
              start={0}
              delay={2}
              // easingFn={(t, b, c, d) => {
              //   return c * (t /= d) * t + b;
              // }}

              className=''
            />
          </span>
        </h3>
        <p className='mt-4 text-xl font-medium text-gray-900'>
          Projects delivered
        </p>
        <p className='mt-0.5 text-base text-gray-500'>In last 6 years</p>
      </div>

      <div>
        <h3 className='text-7xl font-bold'>
          <span className='bg-gradient-to-r from-fuchsia-600 to-blue-600 bg-clip-text text-transparent'>
            <CountUp
              end={37}
              duration={20}
              redraw={true}
              useIndianSeparators={true}
              startVal={0}
              startOnMount={true}
              smartEasingAmount={1}
              start={0}
              delay={2}
              // easingFn={(t, b, c, d) => {
              //   return c * (t /= d) * t + b;
              // }}

              className=''
            />
            +
          </span>
        </h3>
        <p className='mt-4 text-xl font-medium text-gray-900'>Team members</p>
        <p className='mt-0.5 text-base text-gray-500'>
          Working for your success
        </p>
      </div>
    </div>
  );
}

{
  /* {aboutStats.map((stat) => (
        <div
          key={stat.id}
          className={
            'bg-green-100 flex gap-x-2 p-4 rounded-md shadow-md shadow-orange-200 animate__animated animate__fadeInUp'
          }>
          <div className={'justify-self-center self-center'}>
            <stat.icon className={'size-10 text-orange-600'} />
          </div>
          <div
            className={
              'flex-1 space-y-4 flex flex-col justify-center items-center'
            }>
            <h4 className={'text-green-950 inline-flex items-center gap-x-2'}>
              <CountUp
                end={stat.count}
                duration={20}
                redraw={true}
                useIndianSeparators={true}
                startVal={0}
                startOnMount={true}
                smartEasingAmount={1}
                start={0}
                delay={2}
                // easingFn={(t, b, c, d) => {
                //   return c * (t /= d) * t + b;
                // }}

                className='text-5xl font-semibold'
              />
              <span className={'text-base font-semibold'}>
                <FaPlus className={'size-4 '} />
              </span>
            </h4>
            <p className={'text-xs md:text-sm lg:text-base font-medium'}>
              {stat.title}
            </p>
          </div>
        </div>
      ))} */
}

/*
<CountUp
                end={stat.count}
                duration={20}
                redraw={true}
                useIndianSeparators={true}
                startVal={0}
                startOnMount={true}
                smartEasingAmount={1}
                start={0}
                delay={2}
                // easingFn={(t, b, c, d) => {
                //   return c * (t /= d) * t + b;
                // }}

                className='text-5xl font-semibold'
              />
*/
