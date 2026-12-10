import { NextResponse } from 'next/server';
import { getTool } from '@/lib/tools';
export function GET(_request: Request, { params }: { params: { slug: string } }) {
  const tool = getTool(params.slug);
  if (!tool) return NextResponse.redirect(new URL('/', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'));
  console.info(JSON.stringify({ event: 'affiliate_click', tool: tool.slug, timestamp: new Date().toISOString() }));
  return NextResponse.redirect(tool.affiliateUrl || tool.website, { status: 302 });
}
