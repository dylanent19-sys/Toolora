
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
    return (
      <main style={{ padding: '40px', color: 'white', background: '#111' }}>
        <h1>Database connection error</h1>
        <p>{error.message}</p>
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
    tags: row.tags ?? [],
  }));

  return <TooloraApp tools={tools} />;
}
