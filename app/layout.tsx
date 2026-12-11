
import type { Metadata } from 'next';
import './globals.css';
import PageViewTracker from '@/components/PageViewTracker';

const baseUrl = 'https://toolora-xi-lyart.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: 'Toolora AI — Discover the best AI tools',
  description:
    'Explore AI tools for writing, design, video, productivity, research and more.',
  verification: {
    google: '9K8f7cx9cigoO_hN-XfhYK2_KxNUKUK9y2AXKjIyvP0',
  },
  openGraph: {
    title: 'Toolora AI — Discover the best AI tools',
    description:
      'Discover and explore AI tools for writing, design, video, productivity, research and more.',
    url: baseUrl,
    siteName: 'Toolora AI',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Toolora AI — Discover the best AI tools',
    description:
      'Discover AI tools for productivity, creativity, research and more.',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Toolora AI',
  url: baseUrl,
  description:
    'A directory to discover AI tools for writing, design, video, productivity, research and more.',
  publisher: {
    '@type': 'Organization',
    name: 'Toolora AI',
    url: baseUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        <PageViewTracker />
        {children}
      </body>
    </html>
  );
}
