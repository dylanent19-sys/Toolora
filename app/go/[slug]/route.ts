
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const runtime = 'nodejs';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const homeUrl = new URL('/', request.url);

  try {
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

    const { data: tool, error: toolError } = await supabase
      .from('tools')
      .select('slug, website, affiliate_url, published')
      .eq('slug', params.slug)
      .eq('published', true)
      .maybeSingle();

    if (toolError || !tool) {
      return NextResponse.redirect(homeUrl);
    }

    const destination = tool.affiliate_url || tool.website;

    if (!/^https?:\/\//i.test(destination)) {
      return NextResponse.redirect(homeUrl);
    }

    const referrer = request.headers.get('referer');
    const country = request.headers.get('x-vercel-ip-country');

    const { error: clickError } = await supabase
      .from('affiliate_clicks')
      .insert({
        tool_slug: tool.slug,
        referrer: referrer ? referrer.slice(0, 2048) : null,
        country: country || null,
      });

   if (clickError) {
  console.error('Affiliate click tracking failed:', clickError.message);
} else {
  console.info('AFFILIATE CLICK SAVED:', tool.slug);
}
    }

    return NextResponse.redirect(destination, { status: 302 });
  } catch (error) {
    console.error('Affiliate redirect failed:', error);
    return NextResponse.redirect(homeUrl);
  }
}
