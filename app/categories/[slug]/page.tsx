
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Tool } from '@/lib/tools';

const baseUrl = 'https://toolora-xi-lyart.vercel.app';

const categoryMap: Record<string, { name: string; description: string }> = {
  'ai-productivity': {
    name: 'Productivity',
    description: 'Discover AI productivity tools that help you organize work, automate tasks and get more done.',
  },
  'ai-writing': {
    name: 'Writing',
    description: 'Explore AI writing tools for creating content, improving grammar, editing and generating ideas.',
  },
  'ai-image': {
    name: 'Image Generation',
    description: 'Discover AI image generators for creating artwork, illustrations and visual content.',
  },
  'ai-video': {
    name: 'Video',
    description: 'Explore AI video tools for generating videos, editing footage and creating visual stories.',
  },
  audio: {
    name: 'Audio',
    description: 'Find AI audio tools for voice generation, speech, sound and audio production.',
  },
  design: {
    name: 'Design',
    description: 'Discover AI design tools for graphics, presentations and creative projects.',
  },
  marketing: {
    name: 'Marketing',
    description: 'Explore AI marketing tools for content creation, campaigns and business growth.',
  },
  research: {
    name: 'Research',
    description: 'Find AI research tools for searching, exploring topics and understanding information.',
  },
};

export function generateStaticParams() {
  return Object.keys(categoryMap).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const category = categoryMap[params.slug];

  if (!category) {
    return { title: 'Category Not Found | Toolora AI' };
  }

  const url = `${baseUrl}/categories/${params.slug}`;

  return {
    title: `Best AI ${category.name} Tools | Toolora AI`,
    description: category.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `Best AI ${category.name} Tools | Toolora AI`,
      description: category.description,
      url,
      siteName: 'Toolora AI',
      type: 'website',
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const category = categoryMap[params.slug];

  if (!category) notFound();

  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('published', true)
    .eq('category', category.name)
    .order('featured', { ascending: false })
    .order('name');

  if (error) {
    console.error('Category tools query failed:', error.message);

    return (
      <main className="detail-page">
        <section className="detail-wrap">
          <h1>Unable to load tools</h1>
          <p>Please try again later.</p>
          <Link href="/">Back to Toolora AI</Link>
        </section>
      </main>
    );
  }

  const tools: Tool[] = (data || []).map((row) => ({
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
    tags: row.tags ?? [],
  }));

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
        <div className="eyebrow">EXPLORE AI TOOLS</div>

        <h1>Best AI {category.name} Tools</h1>

        <p>{category.description}</p>

        <p>
          Explore our collection of AI {category.name.toLowerCase()} tools.
          Compare available options, check pricing and discover tools
          that fit your needs.
        </p>

        <div className="detail-tags">
          <span>{tools.length} published tools</span>
          <span>{category.name}</span>
        </div>

        {tools.length > 0 ? (
          <div className="tool-grid">
            {tools.map((tool) => (
              <article className="tool-card" key={tool.slug}>
                <div className="card-top">
                  <div className="tool-icon">
                    {tool.name.slice(0, 1)}
                  </div>

                  <span className={`price ${tool.pricing.toLowerCase()}`}>
                    {tool.pricing}
                  </span>
                </div>

                <div className="card-copy">
                  <h3>{tool.name}</h3>
                  <p>{tool.tagline}</p>
                </div>

                <div className="card-meta">
                  <span>{tool.category}</span>

                  <Link
                    href={`/tools/${tool.slug}`}
                    className="card-link"
                  >
                    View tool <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>More tools coming soon</h2>
            <p>We're working on adding more tools to this category.</p>
          </div>
        )}

        <p style={{ marginTop: '35px' }}>
          <Link href="/">Explore all AI tools</Link>
        </p>
      </section>
    </main>
  );
}
