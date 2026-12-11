
import TooloraApp from '@/components/TooloraApp';
import { supabase } from '@/lib/supabase';
import { type Tool } from '@/lib/tools';

export default async function Home() {
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .eq('published', true)
    .order('featured', { ascending: false })
    .order('name');

  if (error) {
    console.error('Failed to load tools:', error.message);
  }

  const tools: Tool[] = (data ?? []).map((row) => ({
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

  return <TooloraApp tools={tools} />;
}

