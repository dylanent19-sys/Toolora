
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import ToolImage from '@/components/ToolImage';
import ToolReviews from '@/components/ToolReviews';

export const dynamic = 'force-dynamic';

const SITE_URL = 'https://toolora-xi-lyart.vercel.app';

async function getTool(slug: string) {
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();

  if (error || !data) return null;

  return data;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const tool = await getTool(params.slug);

  if (!tool) {
    return {
      title: 'Tool Not Found | Toolora AI',
      robots: { index: false, follow: false },
    };
  }

  const title = `${tool.name} Review, Features & Pricing | Toolora AI`;
  const description =
    tool.description ||
    tool.tagline ||
    `Discover ${tool.name}, explore its features and check pricing on Toolora AI.`;

  const imageUrl =
    typeof tool.image_url === 'string' && tool.image_url.trim()
      ? tool.image_url.trim()
      : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/tools/${tool.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/tools/${tool.slug}`,
      siteName: 'Toolora AI',
      type: 'website',
      ...(imageUrl ? { images: [{ url: imageUrl }] } : {}),
    },
    twitter: {
      card: imageUrl ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: { slug: string };
}) {
  const tool = await getTool(params.slug);

  if (!tool) {
    notFound();
  }

  const imageUrl =
    typeof tool.image_url === 'string' && tool.image_url.trim()
      ? tool.image_url.trim()
      : null;

  const destination = tool.affiliate_url
    ? `/go/${tool.slug}`
    : tool.website;

  const { data: reviews } = await supabase
    .from('tool_reviews')
    .select('id, reviewer_name, rating, review_text, created_at')
    .eq('tool_id', tool.id)
    .eq('status', 'approved')
    .order('created_at', { ascending: false });

  const { data: relatedTools } = await supabase
    .from('tools')
    .select('id, slug, name, tagline, category, pricing, image_url')
    .eq('published', true)
    .eq('category', tool.category)
    .neq('slug', tool.slug)
    .limit(3);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    description: tool.description || tool.tagline,
    applicationCategory: tool.category,
    operatingSystem: 'Web',
    url: tool.website,
    image: imageUrl || undefined,
    offers: {
      '@type': 'Offer',
      price: tool.pricing === 'Free' ? '0' : undefined,
      priceCurrency: 'USD',
      description: `${tool.pricing} pricing`,
    },
  };

  return (
    <main className="detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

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
              minWidth: '90px',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            {imageUrl ? (
              <ToolImage
                key={`${tool.id}-${imageUrl}`}
                src={imageUrl}
                alt={`${tool.name} logo`}
                fallback={tool.name}
                className="tool-card-image"
              />
            ) : (
              <div
                className="tool-image-fallback"
                role="img"
                aria-label={`${tool.name} logo unavailable`}
              >
                {tool.name?.charAt(0).toUpperCase()}
              </div>
            )}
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

        <ToolReviews
          toolId={tool.id}
          initialReviews={reviews || []}
        />

        {relatedTools && relatedTools.length > 0 && (
          <section style={{ marginTop: '55px' }}>
            <h2>More tools you may like</h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                gap: '16px',
                marginTop: '22px',
              }}
            >
              {relatedTools.map((related) => (
                <Link
                  href={`/tools/${related.slug}`}
                  key={related.id}
                  className="tool-card"
                  style={{
                    display: 'block',
                    color: 'inherit',
                    textDecoration: 'none',
                  }}
                >
                  <div
                    className="tool-icon"
                    style={{
                      width: '52px',
                      height: '52px',
                      overflow: 'hidden',
                    }}
                  >
                    <ToolImage
                      src={related.image_url}
                      alt={`${related.name} logo`}
                      fallback={related.name}
                      className="tool-card-image"
                    />
                  </div>

                  <div className="card-copy">
                    <h3>{related.name}</h3>
                    <p>{related.tagline}</p>
                  </div>

                  <div className="card-meta">
                    <span>{related.category}</span>
                    <span>{related.pricing}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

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
