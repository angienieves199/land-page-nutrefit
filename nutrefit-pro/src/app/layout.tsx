import type { Metadata } from 'next';
import { Outfit, Nunito } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nutrefit | Controla la ansiedad y cuida tu peso de forma natural',
  description:
    'Suplemento natural en cápsulas que apoya el control de ansiedad por comer, puede contribuir a acelerar el metabolismo y reducir medidas. 100% natural, sin estimulantes fuertes.',
  openGraph: {
    title: 'Nutrefit | Controla la ansiedad y cuida tu peso',
    description:
      'Suplemento natural en cápsulas. Apoya el control de ansiedad, metabolismo y bienestar. Sin estimulantes fuertes.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${outfit.variable} ${nunito.variable}`}>
      <body className="font-sans antialiased text-gray-800 bg-nutrefit-cream">
        {children}
      </body>
    </html>
  );
}
