import { DotGothic16, Manrope, Archivo, Archivo_Narrow, Source_Serif_4 } from 'next/font/google';
import './globals.css';

const dotGothic16 = DotGothic16({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

const manrope = Manrope({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

const archivo = Archivo({
  weight: ['400', '800'],
  subsets: ['latin'],
  display: 'swap',
});

const archivoNarrow = Archivo_Narrow({
  weight: '500',
  subsets: ['latin'],
  display: 'swap',
});

const sourceSerif4 = Source_Serif_4({
  weight: '600',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'Koviddha - Product Designer Portfolio | UI/UX Design & Creative Work',
  description: 'Explore Koviddha\'s product design portfolio featuring innovative UI/UX projects, design tools expertise, and professional journey. View creative work samples and get in touch.',
  keywords: 'product designer, UI/UX design, portfolio, creative design, web design, Koviddha designer',
  openGraph: {
    type: 'website',
    title: 'Koviddha - Product Designer Portfolio | UI/UX Design',
    description: 'Explore Koviddha\'s product design portfolio featuring innovative UI/UX projects, design tools expertise, and professional journey.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={manrope.className}>
        {children}
      </body>
    </html>
  );
}