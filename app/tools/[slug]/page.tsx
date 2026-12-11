
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react';
import { Metadata } from 'next';
import { getTool, tools } from '@/lib/tools';

const baseUrl = 'https://toolora-xi-lyart.vercel.app';

export function generateStaticParams() {
  return tools.map((tool) => ({
    slug: tool.slug,
  }));
}

// Generate unique SEO metadata for every AI tool
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const tool = getTool(params.slug);

  if (!tool) {
    return {
      title: 'Tool Not Found | Toolora AI',
    };
  }

  const pageUrl = `${baseUrl}/tools/${tool.slug}`;

  const description = `${tool.tagline}. ${tool.description}`
    .replace(/\s+/g, ' ')
    .slice(0, 160);

  return {
    title: `${tool.name} – Features, Pricing & Overview | Toolora AI`,
    description,
    keywords: [
      tool.name,
      `${tool.name} AI`,
      tool.category,
      'AI tools',
      'AI software',
      ...tool.tags,
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${tool.name} | Toolora AI`,
      description,
      url: pageUrl,
      siteName: 'Toolora AI',
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: `${tool.name} | Toolora AI`,
      description,
    },
  };
}

export default function ToolPage({
  params,
}: {
  params: { slug: string };
}) {
  const tool = getTool(params.slug);

  if (!tool) notFound();

  const destination = tool.affiliateUrl
    ? `/go/${tool.slug}`
    : tool.website;

  return (
    <main className="detail-page">
      <header className="site-header">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <Sparkles size={19} />
          </span>
          toolora<span>ai</span>
        </Link>

        <Link href="/" className="back-link">
          <ArrowLeft size={16} /> Back to directory
        </Link>
      </header>

      <section className="detail-wrap">
        <div className="eyebrow">
          {tool.category.toUpperCase()} TOOL
        </div>

        <div className="detail-title-row">
          <div className="tool-icon big">
            {tool.name.slice(0, 1)}
          </div>

          <div>
            <h1>{tool.name}</h1>
            <p>{tool.tagline}</p>
          </div>
        </div>

        <div className="detail-tags">
          <span className={`price ${tool.pricing.toLowerCase()}`}>
            {tool.pricing}
          </span>

          <span>{tool.category}</span>

          {tool.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>

        <div className="detail-panel">
          <h2>About {tool.name}</h2>

          <p>{tool.description}</p>

          <p>
            Visit the provider&apos;s official website to see current
            features, plans and terms. Pricing and availability can
            change, so confirm details before subscribing.
          </p>

          <a
            className="primary-btn"
            href={destination}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit {tool.name} <ArrowUpRight size={16} />
          </a>
        </div>

        <p className="disclosure-note">
          Some links on Toolora AI may be affiliate links. If you make
          a purchase through one of these links, we may earn a
          commission at no extra cost to you.{' '}
          <Link href="/disclosure">Learn more</Link>.
        </p>
      </section>
    </main>
  );
}
