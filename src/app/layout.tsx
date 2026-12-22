import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pearl Explorer — Discover Sri Lanka, Your Way',
  description:
    'Plan your perfect Sri Lankan adventure. Explore breathtaking destinations, book trusted local guides, and create unforgettable travel experiences — all in one place.',
  icons: {
    icon: '/images/logo_pearl.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600;700&family=Commissioner:wght@400;500;600&family=Source+Code+Pro:wght@500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
