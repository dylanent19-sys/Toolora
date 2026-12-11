
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const pagePath = body.pagePath;

    if (
      typeof pagePath !== 'string' ||
      !pagePath.startsWith('/') ||
      pagePath.length > 500 ||
      pagePath.startsWith('/admin') ||
      pagePath.startsWith('/api') ||
      pagePath.startsWith('/go')
    ) {
      return NextResponse.json(
        { error: 'Invalid page path' },
        { status: 400 }
      );
    }

    const supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const { data, error } = await supabase
      .from('page_views')
      .insert({
        page_path: pagePath,
        referrer: request.headers.get('referer')?.slice(0, 2048) || null,
        country: request.headers.get('x-vercel-ip-country') || null,
      })
      .select('id, page_path, viewed_at')
      .single();

    if (error) {
      console.error('Page view tracking failed:', error.message);
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    console.info('PAGE VIEW SAVED:', data);

    return NextResponse.json({ success: true, record: data });
  } catch (error) {
    console.error('Visitor tracking error:', error);

    return NextResponse.json(
      { error: 'Tracking request failed' },
      { status: 500 }
    );
  }
}
