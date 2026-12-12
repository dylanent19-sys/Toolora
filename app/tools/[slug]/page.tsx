
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import ToolImage from '@/components/ToolImage';

export const dynamic = 'force-dynamic';

export default async function ToolPage({
  params,
}: {
  params: { slug: string };
}) {
  const { data: tool, error } = await supabase
    .from('tools')
    .select('*')
    .eq('slug', params.slug)
    .eq('published', true)
    .maybeSingle();

  if (error || !tool) {
    notFound();
  }

  const destination = tool.affiliate_url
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
          <ArrowLeft size={16} />
          Back to directory
        </Link>
      </header>

      <section className="detail-wrap">
        <div className="eyebrow">
          {tool.category?.toUpperCase()} TOOL
        </div>

        <div className="detail-title-row">
          <div
            className="tool-icon big"
            style={{
              width: '90px',
              height: '90px',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <ToolImage
              src={tool.image_url}
              alt={`${tool.name} logo`}
              fallback={tool.name}
              className="tool-card-image"
            />
          </div>

          <div>
            <h1>{tool.name}</h1>
            <p>{tool.tagline}</p>
          </div>
        </div>

        <div className="detail-tags">
          <span className={`price ${tool.pricing?.toLowerCase()}`}>
            {tool.pricing}
          </span>

          <span>{tool.category}</span>

          {(tool.tags || []).map((tag: string) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>

        <div className="detail-panel">
          <h2>About {tool.name}</h2>

          <p>{tool.description}</p>

          <p>
            Visit the provider's official website to see current
            features, plans and terms. Pricing and availability
            can change, so confirm details before subscribing.
          </p>

          <a
            className="primary-btn"
            href={destination}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit {tool.name}
            <ArrowUpRight size={16} />
          </a>
        </div>

        <p className="disclosure-note">
          Some links on Toolora AI may be affiliate links.
          If you make a purchase through these links, we may
          earn a commission at no extra cost to you.{' '}
          <Link href="/disclosure">Learn more</Link>.
        </p>
      </section>
    </main>
  );
}
