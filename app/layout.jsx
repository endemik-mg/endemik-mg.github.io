import './globals.css';
import { ScrollProgress } from '@/components/motion';
import { asset } from '@/lib/contact';
import Glass from '@/components/Glass';

export const metadata = {
  title: "ENDEMIK mg · Wear what's found nowhere else",
  description: 'ENDEMIK mg is a Malagasy clothing brand. Drop 01 is the Lemur Drop: tees for lemurs found only in Madagascar, with their real names and conservation status.',
  icons: { icon: asset('/assets/img/mark.png') },
  openGraph: {
    title: 'ENDEMIK mg · The Lemur Drop',
    description: 'Clothing for species found nowhere else. Drop 01: lemurs.',
    images: ['https://images.unsplash.com/photo-1792986938320-625a690b7fa8?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export const viewport = { themeColor: '#070A09' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href={asset('/assets/fonts/Archivo-var.woff2')} as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href={asset('/assets/fonts/Questrial-400.woff2')} as="font" type="font/woff2" crossOrigin="" />
        <link rel="stylesheet" href={asset('/assets/css/fonts.css')} />
      </head>
      <body>
        <Glass />
        <ScrollProgress />
        {/* Fabric warp and speckled ink for the tee prints. */}
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
          <filter id="endemik-ink" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="2" seed="7" result="w" />
            <feDisplacementMap in="SourceGraphic" in2="w" scale="9" xChannelSelector="R" yChannelSelector="G" result="d" />
            <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="3" result="g" />
            <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.4 0 0 0 2.25" result="m" />
            <feComposite in="d" in2="m" operator="in" />
          </filter>
        </svg>
        {children}
      </body>
    </html>
  );
}
