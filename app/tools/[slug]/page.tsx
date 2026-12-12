
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import {
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

import { supabase } from '@/lib/supabase';
import type { Tool } from '@/lib/tools';
import ToolReviews from '@/components/ToolReviews';
import ToolImage from '@/components/ToolImage';

export const dynamic = 'force-dynamic';

const baseUrl = 'https://toolora-xi-lyart.vercel.app';

async function getTool(slug: string): Promise<Tool | null> {
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return {
    slug: data.slug,
    name: data.name,
    tagline: data.tagline,
    description: data.description,
    category: data.category,
    pricing: data.pricing,
    featured: data.featured,
    website: data.website,
    affiliateUrl: data.affiliate_url ?? undefined,
    affiliateProgram: data.affiliate_program ?? undefined,
    imageUrl: data.image_url ?? undefined,
    tags: data.tags ?? [],
  };
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const tool = await getTool(params.slug);

  if (!tool) {
    return { title: 'Tool Not Found | Toolora AI' };
  }

  const title = `${tool.name} Review, Features & Pricing | Toolora AI`;
  const description = `${tool.tagline} Explore ${tool.name}'s features, pricing information and details on Toolora AI.`;

  return {
    title,
    description,
    keywords: [
      tool.name,
      `${tool.name} review`,
      `${tool.name} pricing`,
      `${tool.name} features`,
      tool.category,
      'AI tools',
    ],
    alternates: {
      canonical: `${baseUrl}/tools/${tool.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/tools/${tool.slug}`,
      siteName: 'Toolora AI',
      type: 'website',
      images: tool.imageUrl
        ? [{ url: tool.imageUrl, alt: `${tool.name} logo` }]
        : undefined,
    },
    twitter: {
      card: tool.imageUrl ? 'summary_large_image' : 'summary',
      title,
      description,
      images: tool.imageUrl ? [tool.imageUrl] : undefined,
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

  const { data: toolRecord } = await supabase
    .from('tools')
    .select('id')
    .eq('slug', tool.slug)
    .maybeSingle();

  if (!toolRecord) {
    notFound();
  }

  const { data: reviewData, error: reviewError } = await supabase
    .from('tool_reviews')
    .select('id, reviewer_name, rating, review_text, created_at')
    .eq('tool_id', toolRecord.id)
    .eq('status', 'approved')
    .order('created_at', { ascending: false });

  console.log('TOOLORA REVIEW DIAGNOSTIC:', {
    toolFound: !!toolRecord,
    reviewsFound: reviewData?.length ?? 0,
    reviewError: reviewError?.message ?? null,
  });

  // Fetch other published tools in the same category.
  const { data: relatedData } = await supabase
    .from('tools')
    .select('*')
    .eq('published', true)
    .eq('category', tool.category)
    .neq('slug', tool.slug)
    .order('featured', { ascending: false })
    .order('name')
    .limit(4);

  const relatedTools: Tool[] = (relatedData || []).map((row) => ({
    slug: row.slug,
    name: row.name,
    tagline: row.tagline,
    description: row.description,
    category: row.category,
    pricing: row.pricing,
    featured: row.featured,
    website: row.website,
    affiliateUrl: row.affiliate_url ?? undefined,
    affiliateProgram: row.affiliate_program ?? undefined,
    imageUrl: row.image_url ?? undefined,
    tags: row.tags ?? [],
  }));

  const features = tool.tags.length
    ? tool.tags
    : [
        tool.category,
        'AI-powered functionality',
        'Digital productivity',
      ];

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    description: tool.description || tool.tagline,
    applicationCategory: tool.category,
    operatingSystem: 'Web',
    url: tool.website,
    image: tool.imageUrl || undefined,
    offers: {
      '@type': 'Offer',
      category: tool.pricing,
      url: tool.website,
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
        <div className="eyebrow">TOOLORA AI TOOL DIRECTORY</div>

        <div className="detail-tags">
          <span>{tool.category}</span>
          <span>{tool.pricing}</span>
          {tool.featured && <span>Featured tool</span>}
        </div>

        {/* Main tool image */}
        <div
          style={{
            width: '100%',
            maxWidth: '260px',
            height: '220px',
            margin: '28px auto',
            padding: '16px',
            borderRadius: '22px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <ToolImage
            src={tool.imageUrl}
            alt={`${tool.name} logo`}
            fallback={tool.name}
            className="tool-detail-image"
          />
        </div>

        <h1>{tool.name}</h1>

        <p>{tool.tagline}</p>

        <div style={{ marginTop: '30px' }}>
          <a href={`/go/${tool.slug}`} className="primary-btn">
            Visit {tool.name}
            <ArrowUpRight size={17} />
          </a>
        </div>

        <section style={{ marginTop: '55px' }}>
          <h2>About {tool.name}</h2>

          <p>
            {tool.description ||
              `${tool.name} is an AI tool listed in the ${tool.category} category.`}
          </p>

          <p>
            Explore what this tool offers and visit its official website
            for the latest information about its features and services.
          </p>
        </section>

        <section style={{ marginTop: '45px' }}>
          <h2>Key Features and Capabilities</h2>

          <p>These topics are associated with this listing:</p>

          <ul>
            {features.map((feature) => (
              <li key={feature} style={{ marginBottom: '12px' }}>
                <CheckCircle2
                  size={16}
                  style={{
                    display: 'inline',
                    marginRight: '9px',
                    verticalAlign: 'middle',
                  }}
                />
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginTop: '45px' }}>
          <h2>Advantages to Consider</h2>

          <ul>
            <li style={{ marginBottom: '12px' }}>
              Listed under {tool.category} to help visitors discover
              relevant tools.
            </li>

            <li style={{ marginBottom: '12px' }}>
              Pricing is labelled as {tool.pricing} to help visitors
              compare options.
            </li>

            <li style={{ marginBottom: '12px' }}>
              Visitors can explore the provider's website for further
              product information.
            </li>
          </ul>
        </section>

        <section style={{ marginTop: '45px' }}>
          <h2>Limitations and Things to Check</h2>

          <ul>
            <li style={{ marginBottom: '12px' }}>
              Features and usage limits may vary depending on the
              provider's plan.
            </li>

            <li style={{ marginBottom: '12px' }}>
              Pricing and subscription conditions can change.
            </li>

            <li style={{ marginBottom: '12px' }}>
              Check the provider's terms, privacy policy and licensing
              conditions before using the service.
            </li>
          </ul>
        </section>

        <section style={{ marginTop: '45px' }}>
          <h2>Frequently Asked Questions</h2>

          <article style={{ marginBottom: '24px' }}>
            <h3>What is {tool.name}?</h3>
            <p>{tool.description || tool.tagline}</p>
          </article>

          <article style={{ marginBottom: '24px' }}>
            <h3>Is {tool.name} free?</h3>

            <p>
              Toolora AI currently lists {tool.name} as {tool.pricing}.
              Visit the provider's website to confirm current pricing,
              free-plan limits and subscription options.
            </p>
          </article>

          <article style={{ marginBottom: '24px' }}>
            <h3>Where can I access {tool.name}?</h3>

            <p>
              You can visit the provider's website using the button
              on this page.
            </p>
          </article>

          <article style={{ marginBottom: '24px' }}>
            <h3>Does Toolora AI own {tool.name}?</h3>

            <p>
              No. {tool.name} is listed for discovery purposes.
              It is provided and operated by its respective owner.
            </p>
          </article>
        </section>

        <section style={{ marginTop: '45px' }}>
          <h2>Explore {tool.name}</h2>

          <p>
            Ready to learn more? Visit the provider's website to
            explore its latest features and pricing.
          </p>

          <a
            href={`/go/${tool.slug}`}
            className="primary-btn"
            style={{ marginTop: '15px' }}
          >
            Visit Official Website
            <ExternalLink size={16} />
          </a>

          <p style={{ fontSize: '13px', marginTop: '18px' }}>
            Toolora AI may earn a commission if you visit or purchase
            through certain qualifying affiliate links. This does not
            increase your price. Not every listing contains an
            affiliate link.
          </p>
        </section>

        <ToolReviews
          toolId={toolRecord.id}
          initialReviews={reviewData ?? []}
        />

        {relatedTools.length > 0 && (
          <section style={{ marginTop: '55px' }}>
            <h2>Related {tool.category} Tools</h2>

            <p>
              Explore other AI tools in the same category and
              discover alternatives that may suit your needs.
            </p>

            <div className="tool-grid">
              {relatedTools.map((related) => (
                <article className="tool-card" key={related.slug}>
                  <div className="card-top">
                    <div className="tool-icon">
                      <ToolImage
                        src={related.imageUrl}
                        alt={`${related.name} logo`}
                        fallback={related.name}
                        className="tool-card-image"
                      />
                    </div>

                    <span
                      className={`price ${related.pricing.toLowerCase()}`}
                    >
                      {related.pricing}
                    </span>
                  </div>

                  <div className="card-copy">
                    <h3>{related.name}</h3>
                    <p>{related.tagline}</p>
                  </div>

                  <div className="card-meta">
                    <span>{related.category}</span>

                    <Link
                      href={`/tools/${related.slug}`}
                      className="card-link"
                    >
                      View tool <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <p style={{ marginTop: '45px' }}>
          <Link href="/">Explore more AI tools</Link>
        </p>
      </section>
    </main>
  );
}
