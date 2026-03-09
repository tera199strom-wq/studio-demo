
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PT Global Einstein | Luxury Architectural Excellence',
  description: 'Precision, innovation, and timeless design in architectural consulting.',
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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased text-foreground bg-background" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
