
import type { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://toolora-xi-lyart.vercel.app';

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/disclosure`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const categorySlugs = [
    'ai-productivity',
    'ai-writing',
    'ai-image',
    'ai-video',
    'audio',
    'design',
    'marketing',
    'research',
  ];

  const categoryPages: MetadataRoute.Sitemap = categorySlugs.map((slug) => ({
    url: `${baseUrl}/categories/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  try {
    const supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_PUBLISHABLE_KEY!
    );

    const { data: tools, error } = await supabase
      .from('tools')
      .select('slug, updated_at')
      .eq('published', true);

    if (error) {
      console.error('Sitemap tools query failed:', error.message);
      return [...staticPages, ...categoryPages];
    }

    const toolPages: MetadataRoute.Sitemap = (tools || []).map((tool) => ({
      url: `${baseUrl}/tools/${tool.slug}`,
      lastModified: tool.updated_at
        ? new Date(tool.updated_at)
        : new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

    return [...staticPages, ...categoryPages, ...toolPages];
  } catch (error) {
    console.error('Sitemap generation failed:', error);
    return [...staticPages, ...categoryPages];
  }
}
