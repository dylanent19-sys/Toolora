
import type { Metadata } from 'next';
import TooloraApp from '@/components/TooloraApp';
import { supabase } from '@/lib/supabase';
import { type Tool } from '@/lib/tools';

const baseUrl = 'https://toolora-xi-lyart.vercel.app';

export const metadata: Metadata = {
  title: 'Toolora AI — Discover the Best AI Tools for Work and Creativity',
  description:
    'Discover and compare AI tools for writing, productivity, image generation, video, audio, design, marketing and research. Find the right AI tools for your needs.',
  keywords: [
    'AI tools',
    'best AI tools',
    'free AI tools',
    'AI tool directory',
    'AI productivity tools',
    'AI writing tools',
    'AI image generators',
    'AI video tools',
    'artificial intelligence software',
  ],
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    title: 'Toolora AI — Discover the Best AI Tools',
    description:
      'Explore AI tools for productivity, writing, design, video, research and more. Find the right tools for your workflow.',
    url: baseUrl,
    siteName: 'Toolora AI',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Toolora AI — Discover the Best AI Tools',
    description:
      'Explore useful AI tools for work, creativity and everyday life.',
  },
};

const faqs = [
  {
    question: 'What is Toolora AI?',
    answer:
      'Toolora AI is an online directory that helps people discover AI tools across categories such as productivity, writing, image generation, video, audio, design, marketing and research.',
  },
  {
    question: 'Are the AI tools listed on Toolora AI free?',
    answer:
      'Toolora AI lists free, freemium and paid tools. Each listing includes a pricing label, but visitors should check the provider website for the latest pricing and usage limits.',
  },
  {
    question: 'How do I find the right AI tool?',
    answer:
      'You can browse tools by category, search by name or task, and compare pricing labels. Visit individual tool pages to learn more before choosing a service.',
  },
  {
    question: 'Does Toolora AI create or own the listed tools?',
    answer:
      'No. The tools are created and operated by their respective providers. Toolora AI helps visitors discover them through an independent directory.',
  },
  {
    question: 'Does Toolora AI use affiliate links?',
    answer:
      'Some listings may contain affiliate links. Toolora AI may earn a commission when visitors use qualifying links, at no additional cost to them. Not every listing contains an affiliate link.',
  },
];

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default async function Home() {
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('published', true)
    .order('featured', { ascending: false })
    .order('name');

  if (error) {
    return (
      <main style={{ padding: '40px', color: 'white', background: '#111' }}>
        <h1>Database connection error</h1>
        <p>Please try again later.</p>
      </main>
    );
  }

  if (!data || data.length === 0) {
    return (
      <main style={{ padding: '40px', color: 'white', background: '#111' }}>
        <h1>No published tools returned</h1>
        <p>Supabase connected, but returned zero records.</p>
      </main>
    );
  }

  const tools: Tool[] = data.map((row) => ({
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />

      <TooloraApp tools={tools} />

      <section
        className="section-wrap"
        aria-labelledby="homepage-faq-heading"
        style={{ paddingTop: '35px', paddingBottom: '65px' }}
      >
        <div className="section-heading">
          <div>
            <div className="eyebrow">HELP & INFORMATION</div>
            <h2 id="homepage-faq-heading">
              Frequently Asked Questions
            </h2>
            <p>
              Everything you need to know about discovering AI tools on
              Toolora AI.
            </p>
          </div>
        </div>

        {faqs.map((faq) => (
          <details
            key={faq.question}
            style={{
              maxWidth: '850px',
              marginBottom: '12px',
              padding: '18px 22px',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.03)',
            }}
          >
            <summary
              style={{
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: 1.5,
              }}
            >
              {faq.question}
            </summary>

            <p
              style={{
                marginTop: '14px',
                marginBottom: '0',
                lineHeight: 1.8,
                opacity: 0.85,
              }}
            >
              {faq.answer}
            </p>
          </details>
        ))}
      </section>
    </>
  );
    }
  
