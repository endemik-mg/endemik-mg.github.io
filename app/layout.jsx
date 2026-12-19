import './globals.css';
import { asset } from '@/lib/contact';
import './extras.css';
import './glass.css';
import { SHARE_IMAGE } from '@/lib/share';

const SITE = 'https://endemik-mg.github.io';
const DESC = 'Discover the lemurs of Madagascar, our Drop 01 Aye-Aye tee, and our plans for a field school and native forest restoration in 2027.';

export const metadata = {
  metadataBase: new URL(SITE),
  title: "ENDEMIK mg · Protect what's found nowhere else",
  description: DESC,
  alternates: { canonical: '/' },
  icons: { icon: asset('/assets/img/mark.png'), apple: asset('/assets/img/mark.png') },
  openGraph: {
    type: 'website',
    url: SITE + '/',
    siteName: 'ENDEMIK mg',
    locale: 'en_US',
    title: 'ENDEMIK mg · Conservation association, Madagascar',
    description: DESC,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ENDEMIK mg · Conservation association, Madagascar',
    description: DESC,
    images: [SHARE_IMAGE.url],
  },
};

export const viewport = { themeColor: '#faf9f4' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href={asset('/assets/fonts/Anton-400.woff2')} as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href={asset('/assets/fonts/TeXGyreAdventor-bolditalic.woff2')} as="font" type="font/woff2" crossOrigin="" />
        <link rel="stylesheet" href={asset('/assets/css/fonts.css?v=4')} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
