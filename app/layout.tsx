import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ELH Primary 1 - English Learning World',
  description: 'Interactive English learning app for kids',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#E0F4FF] text-slate-800">
        {children}
      </body>
    </html>
  );
}
