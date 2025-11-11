import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Footer from './_components/shared/Footer';
import Navbar from './_components/shared/Navbar';
import FloatingWhatsappButton from './_components/ui/FloatingWhatsappButton';
import ScrollToTop from './_components/ui/ScrollToTop';
import './globals.css';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['100', '300', '400', '500', '700', '900'],
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: 'Sky View GeoSolutions',
  description:
    'Sky View GeoSolutions is a leading provider of geospatial solutions in India. We provide services in GIS, Remote Sensing, Drone Mapping, and more.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`${roboto.variable} antialiased relative`}>
        <Navbar />
        {/* <div className={'max-w-[85em] mx-auto'}>{children}</div> */}
        {children}
        <ScrollToTop />
        <FloatingWhatsappButton />
        <Footer />
        <Toaster gutter={8} />
      </body>
    </html>
  );
}
