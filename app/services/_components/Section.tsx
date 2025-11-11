import Slider from './Slider';

export default function Section({
  sliderPosition,
}: {
  sliderPosition: 'left' | 'right';
}) {
  if (sliderPosition === 'left') {
    return (
      <div className={'grid grid-cols-1 md:grid-cols-2 gap-x-4'}>
        <div className={''}>
          <Slider />
        </div>
        <div className={'grid gap-y-4 px-8'}>
          <p className='text-lg font-normal'>
            <strong>skyviewgeosolution</strong> excels in providing high-quality
            digital data from aerial and satellite imagery for geo solutions.
            Our services include aerial triangulation, creating Digital Terrain
            Models (DTM) and Digital Surface Models (DSM), and digitizing all
            planimetric features along with orthophotos in the most
            cost-effective manner.
          </p>
          <p className={'text-base font-semibold'}>
            Typical Deliverables Include:
          </p>
          <ul className={'list-disc'}>
            <li>Aerial Triangulation Results</li>
            <li>ISAT Project Format Files</li>
            <li>LPS Blockfile</li>
            <li>Exterior Orientation (EO) Parameters in .txt format</li>
            <li>DTM Data</li>
            <li>Breaklines in DWG format</li>
            <li>Bridges in DWG format</li>
            <li>2m Grid in ASC format</li>
            <li>Orthophotos in TIFF and TFW formats</li>
            <li>Mapping Data in DXF format</li>
          </ul>
        </div>
      </div>
    );
  }

  if (sliderPosition === 'right') {
    return (
      <div className={'grid grid-cols-1 md:grid-cols-2 gap-x-4'}>
        <div className={'grid gap-y-4 px-8'}>
          <p className='text-lg font-normal'>
            <strong>skyviewgeosolution</strong> excels in providing high-quality
            digital data from aerial and satellite imagery for geo solutions.
            Our services include aerial triangulation, creating Digital Terrain
            Models (DTM) and Digital Surface Models (DSM), and digitizing all
            planimetric features along with orthophotos in the most
            cost-effective manner.
          </p>
          <p className={'text-base font-semibold'}>
            Typical Deliverables Include:
          </p>
          <ul className={'list-disc'}>
            <li>Aerial Triangulation Results</li>
            <li>ISAT Project Format Files</li>
            <li>LPS Blockfile</li>
            <li>Exterior Orientation (EO) Parameters in .txt format</li>
            <li>DTM Data</li>
            <li>Breaklines in DWG format</li>
            <li>Bridges in DWG format</li>
            <li>2m Grid in ASC format</li>
            <li>Orthophotos in TIFF and TFW formats</li>
            <li>Mapping Data in DXF format</li>
          </ul>
        </div>

        <div className={''}>
          <Slider />
        </div>
      </div>
    );
  }
}
