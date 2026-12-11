
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Tool } from '@/lib/tools';

const baseUrl = 'https://toolora-xi-lyart.vercel.app';

const categoryMap: Record<
  string,
  {
    name: string;
    description: string;
    intro: string;
    tips: string[];
    faqs: { question: string; answer: string }[];
  }
> = {
  'ai-productivity': {
    name: 'Productivity',
    description: 'Discover AI productivity tools that help you organize work, automate tasks and get more done.',
    intro: 'AI productivity tools can help with everyday tasks such as planning, summarizing information, organizing projects and generating ideas. Whether you work independently, study or manage a team, the right tool can help simplify your workflow.',
    tips: [
      'Identify repetitive tasks that take up too much of your time.',
      'Compare free and paid plans before choosing a tool.',
      'Check whether the tool works with the apps you already use.',
    ],
    faqs: [
      { question: 'What are AI productivity tools?', answer: 'They are applications that use artificial intelligence to help people complete tasks, organize work, summarize information and improve efficiency.' },
      { question: 'Are AI productivity tools free?', answer: 'Some offer free plans, while others use freemium models or paid subscriptions. Check each provider for current pricing.' },
      { question: 'How do I choose a productivity tool?', answer: 'Start with the task you want to improve, then compare features, ease of use, integrations and pricing.' },
    ],
  },
  'ai-writing': {
    name: 'Writing',
    description: 'Explore AI writing tools for creating content, improving grammar, editing and generating ideas.',
    intro: 'AI writing tools help users brainstorm, draft, edit and improve written content. They can support blog writing, business communication, social media content and everyday writing tasks.',
    tips: [
      'Choose a tool that supports the type of writing you do.',
      'Review AI-generated text for accuracy and originality.',
      'Compare editing, grammar and content-generation features.',
    ],
    faqs: [
      { question: 'What can AI writing tools do?', answer: 'They can help generate drafts, suggest ideas, improve grammar, rewrite text and adjust tone.' },
      { question: 'Can AI writing tools replace human writers?', answer: 'They can assist with writing, but human review remains important for accuracy, originality, context and quality.' },
      { question: 'Are there free AI writing tools?', answer: 'Yes. Some providers offer free access or limited free plans, while advanced features may require payment.' },
    ],
  },
  'ai-image': {
    name: 'Image Generation',
    description: 'Discover AI image generators for creating artwork, illustrations and visual content.',
    intro: 'AI image generation tools turn written descriptions into visual content. Creators can use them to explore concepts, develop artwork, create illustrations and produce images for different projects.',
    tips: [
      'Check the image styles and output quality offered by each tool.',
      'Review commercial-use and licensing conditions.',
      'Compare image limits, resolution and subscription costs.',
    ],
    faqs: [
      { question: 'What is an AI image generator?', answer: 'It is a tool that uses artificial intelligence to create or modify images, often from written prompts.' },
      { question: 'Can AI-generated images be used commercially?', answer: 'Usage rights vary by provider and subscription. Always check the applicable terms and licensing rules.' },
      { question: 'Do AI image generators have free plans?', answer: 'Some offer free generations or limited credits, while others require a paid subscription.' },
    ],
  },
  'ai-video': {
    name: 'Video',
    description: 'Explore AI video tools for generating videos, editing footage and creating visual stories.',
    intro: 'AI video tools can help turn scripts, images and ideas into video content. They may support video generation, editing, animation, captions and other creative workflows.',
    tips: [
      'Decide whether you need video generation or video editing.',
      'Check export resolution, duration limits and watermark rules.',
      'Compare available editing features and generation credits.',
    ],
    faqs: [
      { question: 'What are AI video tools?', answer: 'They are applications that use AI to generate, edit, enhance or transform video content.' },
      { question: 'Can AI create videos from text?', answer: 'Some tools can generate video clips from text prompts or scripts. Capabilities and quality vary.' },
      { question: 'Are AI video tools free?', answer: 'Some provide limited free credits or trials, while longer videos and advanced features may require payment.' },
    ],
  },
  audio: {
    name: 'Audio',
    description: 'Find AI audio tools for voice generation, speech, sound and audio production.',
    intro: 'AI audio tools support tasks such as text-to-speech, voiceovers, transcription and audio production. They can be useful for creators, businesses, educators and podcasters.',
    tips: [
      'Check the available languages, voices and accents.',
      'Compare audio quality and download formats.',
      'Review voice-cloning consent requirements and usage rights.',
    ],
    faqs: [
      { question: 'What can AI audio tools do?', answer: 'They can generate speech, create voiceovers, transcribe recordings and assist with audio production.' },
      { question: 'Can AI turn text into speech?', answer: 'Yes. Many AI audio tools offer text-to-speech features in different voices and languages.' },
      { question: 'Can I use generated audio commercially?', answer: 'That depends on the provider, plan and applicable licensing terms. Check the terms before publishing.' },
    ],
  },
  design: {
    name: 'Design',
    description: 'Discover AI design tools for graphics, presentations and creative projects.',
    intro: 'AI design tools can make it easier to create graphics, presentations, marketing materials and other visual projects. Some combine traditional design features with AI-assisted creation.',
    tips: [
      'Look for templates that match your intended project.',
      'Check export formats and available customization options.',
      'Review licensing rules for images, fonts and design assets.',
    ],
    faqs: [
      { question: 'What are AI design tools?', answer: 'They are applications that use AI to assist with creating and editing graphics, layouts, presentations and other visual materials.' },
      { question: 'Do I need design experience?', answer: 'Not always. Many tools offer templates and guided workflows for beginners.' },
      { question: 'Can AI design tools create social media graphics?', answer: 'Yes. Some offer templates and features specifically for social media posts and marketing graphics.' },
    ],
  },
  marketing: {
    name: 'Marketing',
    description: 'Explore AI marketing tools for content creation, campaigns and business growth.',
    intro: 'AI marketing tools can support content planning, copywriting, campaign creation and other marketing activities. They help individuals and teams explore ways to improve their marketing workflows.',
    tips: [
      'Choose tools that support your marketing channels.',
      'Check available analytics and collaboration features.',
      'Review subscription costs and usage limits.',
    ],
    faqs: [
      { question: 'What are AI marketing tools?', answer: 'They are applications that use AI to assist with marketing tasks such as content creation, campaign planning and audience research.' },
      { question: 'Can AI help create marketing content?', answer: 'Yes. Many tools can help draft advertisements, social media posts, emails and other marketing materials.' },
      { question: 'Are AI marketing tools suitable for small businesses?', answer: 'Many are designed for individuals and small teams, although features and costs vary by provider.' },
    ],
  },
  research: {
    name: 'Research',
    description: 'Find AI research tools for searching, exploring topics and understanding information.',
    intro: 'AI research tools can help users explore topics, find information, summarize documents and organize research. They can support learning, professional research and everyday questions.',
    tips: [
      'Check whether answers include links to original sources.',
      'Verify important facts using reliable primary sources.',
      'Compare document, search and summarization capabilities.',
    ],
    faqs: [
      { question: 'What are AI research tools?', answer: 'They are tools that use AI to help search for information, summarize material and explore research topics.' },
      { question: 'Can AI research tools make mistakes?', answer: 'Yes. AI-generated answers can contain errors, so important information should be checked against reliable sources.' },
      { question: 'Are AI research tools free?', answer: 'Some offer free access or limited plans, while advanced research features may require a subscription.' },
    ],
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
    alternates: { canonical: url },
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
          <span className="brand-mark"><Sparkles size={19} /></span>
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
        <p>{category.intro}</p>

        <div className="detail-tags">
          <span>{tools.length} published tools</span>
          <span>{category.name}</span>
        </div>

        <h2>Explore {category.name} Tools</h2>
        {tools.length > 0 ? (
          <div className="tool-grid">
            {tools.map((tool) => (
              <article className="tool-card" key={tool.slug}>
                <div className="card-top">
                  <div className="tool-icon">{tool.name.slice(0, 1)}</div>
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
                  <Link href={`/tools/${tool.slug}`} className="card-link">
                    View tool <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>More tools coming soon</h3>
            <p>We're working on adding more tools to this category.</p>
          </div>
        )}

        <section style={{ marginTop: '55px' }}>
          <h2>How to Choose the Right {category.name} Tool</h2>
          <p>Before choosing an AI tool, consider these practical points:</p>
          <ul>
            {category.tips.map((tip) => (
              <li key={tip} style={{ marginBottom: '12px' }}>{tip}</li>
            ))}
          </ul>
        </section>

        <section style={{ marginTop: '45px' }}>
          <h2>Frequently Asked Questions</h2>
          {category.faqs.map((faq) => (
            <article key={faq.question} style={{ marginBottom: '24px' }}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </section>

        <section style={{ marginTop: '45px' }}>
          <h2>Explore More AI Categories</h2>
          <div className="detail-tags">
            {Object.entries(categoryMap)
              .filter(([slug]) => slug !== params.slug)
              .map(([slug, item]) => (
                <Link key={slug} href={`/categories/${slug}`}>
                  {item.name}
                </Link>
              ))}
          </div>
        </section>

        <p style={{ marginTop: '35px' }}>
          <Link href="/">Explore all AI tools</Link>
        </p>
      </section>
    </main>
  );
}
