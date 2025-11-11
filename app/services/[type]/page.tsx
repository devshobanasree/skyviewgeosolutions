import { notFound } from 'next/navigation';

// Return a list of `params` to populate the [slug] dynamic segment
// export async function generateStaticParams() {
//   return [
//     { type: 'remote-sensing-3d-city-modelling' },
//     { type: 'aerial-lidar-mapping' },
//     { type: 'laser-scanning-and-3d-modelling' },
//     { type: 'mobile-mapping' },
//     { type: 'pls-power-line-system' },
//     { type: 'ortho-photo' },
//     { type: 'bim-modelling' },
//     { type: '2d-gis-mapping' },
//   ];
// }

export default function Page({
  params,
  searchParams,
}: {
  params: { type: string };
  searchParams: URLSearchParams;
}) {
  const { type } = params;

  return (
    <main className={'h-screen'}>
      Page-{type}
      <h1>You&apos;re requesting a page that doesn&apos;t exist.</h1>
      {notFound()}
    </main>
  );
}
