import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';

export const metadata: Metadata = {
  title: 'Riwayat | Authentic Pakistani Unstitched Fabrics (Lawn, Chiffon, Boski, Khaddar)',
  description: 'Shop authentic Pakistani unstitched clothes: 3-piece embroidered lawn, luxury festive chiffon, pure khaddar shawls, and men’s royal boski & latha. Nationwide Cash on Delivery (COD).',
  keywords: [
    'unstitched clothes pakistan',
    'pakistani lawn suits',
    'unstitched lawn 3 piece',
    'chiffon embroidered suits',
    'men unstitched boski',
    'pakistani khaddar suit',
    'darzi yardage',
    'cash on delivery pakistan'
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900 font-sans selection:bg-emerald-900 selection:text-amber-200">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
