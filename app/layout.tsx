
import type { Metadata } from 'next';
import './globals.css';
import PageViewTracker from '@/components/PageViewTracker';

export const metadata: Metadata = {
  title: 'Toolora AI — Discover the best AI tools',
  description:
    'Explore AI tools for writing, design, video, productivity, research and more.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <PageViewTracker />
        {children}
      </body>
    </html>
  );
}
