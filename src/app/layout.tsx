import type { Metadata } from 'next';
import './globals.css';
import { InventoryProvider } from '@/context/inventory-context';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Waste Not, Want Not',
  description: 'Track and reduce food waste with smart recipe suggestions.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Belleza&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <InventoryProvider>
          {children}
          <Toaster />
        </InventoryProvider>
      </body>
    </html>
  );
}
