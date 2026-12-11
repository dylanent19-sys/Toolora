
import Link from 'next/link';
import { createSupabaseServerClient } from '@/lib/supabase-server';
import AddToolForm from '@/components/AddToolForm';
import EditToolForm from '@/components/EditToolForm';
import ReviewModeration from '@/components/ReviewModeration';

export default async function AdminPage() {
  const supabase = createSupabaseServerClient();

  const { data: tools, error } = await supabase
    .from('tools')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return (
      <main style={{ padding: '40px', color: 'white', background: '#09090f', minHeight: '100vh' }}>
        <h1>Database error</h1>
        <p>{error.message}</p>
      </main>
    );
  }

  const { data: reviewData, error: reviewError } = await supabase
    .from('tool_reviews')
    .select(`
      id,
      reviewer_name,
      rating,
      review_text,
      status,
      created_at,
      tools ( name )
    `)
    .order('created_at', { ascending: false });

  if (reviewError) {
    return (
      <main style={{ padding: '40px', color: 'white', background: '#09090f', minHeight: '100vh' }}>
        <h1>Review database error</h1>
        <p>{reviewError.message}</p>
      </main>
    );
  }

  const reviews = (reviewData ?? []).map(review => ({
    ...review,
    tools: Array.isArray(review.tools) ? review.tools[0] ?? null : review.tools,
  }));

  return (
    <main style={{
      minHeight: '100vh',
      background: '#09090f',
      color: 'white',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1000px', margin: 'auto' }}>
        <Link href="/" style={{ color: '#a78bfa', textDecoration: 'none' }}>
          ← Back to Toolora AI
        </Link>

        <h1 style={{ fontSize: '32px', marginTop: '30px' }}>
          Toolora AI Admin
        </h1>

        <div style={{ marginTop: '20px', marginBottom: '25px' }}>
          <a
            href="/admin/analytics"
            style={{
              display: 'inline-block',
              background: '#0891b2',
              color: '#ffffff',
              padding: '12px 22px',
              borderRadius: '10px',
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            📊 View Analytics
          </a>
        </div>

        <p style={{ color: '#aaa' }}>
          Manage your AI tools directory.
        </p>

        <div style={{
          background: '#181824',
          padding: '24px',
          borderRadius: '12px',
          marginTop: '30px'
        }}>
          <h2>Total tools: {tools?.length ?? 0}</h2>
          <p style={{ color: '#aaa' }}>
            Published: {tools?.filter(tool => tool.published).length ?? 0}
          </p>
          <p style={{ color: '#aaa' }}>
            Unpublished: {tools?.filter(tool => !tool.published).length ?? 0}
          </p>
        </div>

        <ReviewModeration initialReviews={reviews} />

        <h2 style={{ marginTop: '35px' }}>Your tool listings</h2>

        <div style={{ display: 'grid', gap: '12px', marginTop: '20px' }}>
          {tools?.map(tool => (
            <div key={tool.id} style={{
              background: '#181824',
              border: '1px solid #303044',
              borderRadius: '10px',
              padding: '18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '15px',
              flexWrap: 'wrap'
            }}>
              <div>
                <strong>{tool.name}</strong>
                <p style={{ color: '#aaa', margin: '6px 0 0' }}>
                  {tool.category} · {tool.pricing}
                </p>
              </div>

              <span style={{
                color: tool.published ? '#4ade80' : '#fbbf24'
              }}>
                {tool.published ? 'Published' : 'Unpublished'}
              </span>

              <EditToolForm tool={tool} />
            </div>
          ))}
        </div>

        <AddToolForm />
      </div>
    </main>
  );
}
