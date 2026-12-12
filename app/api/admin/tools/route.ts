
import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase-server';

function validOptionalImageUrl(value: unknown) {
  if (value === undefined || value === null || value === '') {
    return true;
  }

  if (typeof value !== 'string') {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

function cleanImageUrl(value: unknown) {
  return typeof value === 'string' && value.trim()
    ? value.trim()
    : null;
}

export async function POST(request: Request) {
  try {
    const supabase = createSupabaseServerClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'You must be signed in.' },
        { status: 401 }
      );
    }

    const body = await request.json();

    const {
      name,
      slug,
      tagline,
      description,
      category,
      pricing,
      website,
      image_url,
      affiliate_url,
      affiliate_program,
      tags,
      featured,
      published,
    } = body;

    if (
      typeof name !== 'string' || !name.trim() ||
      typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
      typeof category !== 'string' || !category.trim() ||
      !['Free', 'Freemium', 'Paid'].includes(pricing) ||
      typeof website !== 'string' || !/^https?:\/\/\S+$/i.test(website) ||
      !validOptionalImageUrl(image_url)
    ) {
      return NextResponse.json(
        { error: 'Please provide valid tool details and an image URL.' },
        { status: 400 }
      );
    }

    if (
      tags !== undefined &&
      (!Array.isArray(tags) || !tags.every((tag: unknown) => typeof tag === 'string'))
    ) {
      return NextResponse.json(
        { error: 'Tags must be a list of text values.' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('tools')
      .insert({
        name: name.trim(),
        slug,
        tagline: typeof tagline === 'string' ? tagline : '',
        description: typeof description === 'string' ? description : '',
        category: category.trim(),
        pricing,
        website,
        image_url: cleanImageUrl(image_url),
        affiliate_url: typeof affiliate_url === 'string' && affiliate_url.trim()
          ? affiliate_url.trim()
          : null,
        affiliate_program: typeof affiliate_program === 'string' && affiliate_program.trim()
          ? affiliate_program.trim()
          : null,
        tags: tags ?? [],
        featured: featured === true,
        published: published === true,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ tool: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request. Please check the submitted information.' },
      { status: 400 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const supabase = createSupabaseServerClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: 'You must be signed in.' },
        { status: 401 }
      );
    }

    const body = await request.json();

    const {
      id,
      name,
      slug,
      tagline,
      description,
      category,
      pricing,
      website,
      image_url,
      affiliate_url,
      affiliate_program,
      tags,
      featured,
      published,
    } = body;

    if (
      typeof id !== 'string' ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id) ||
      typeof name !== 'string' || !name.trim() ||
      typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
      typeof category !== 'string' || !category.trim() ||
      !['Free', 'Freemium', 'Paid'].includes(pricing) ||
      typeof website !== 'string' || !/^https?:\/\/\S+$/i.test(website) ||
      !validOptionalImageUrl(image_url)
    ) {
      return NextResponse.json(
        { error: 'Please provide valid tool details and an image URL.' },
        { status: 400 }
      );
    }

    if (
      tags !== undefined &&
      (!Array.isArray(tags) || !tags.every((tag: unknown) => typeof tag === 'string'))
    ) {
      return NextResponse.json(
        { error: 'Tags must be a list of text values.' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('tools')
      .update({
        name: name.trim(),
        slug,
        tagline: typeof tagline === 'string' ? tagline : '',
        description: typeof description === 'string' ? description : '',
        category: category.trim(),
        pricing,
        website,
        image_url: cleanImageUrl(image_url),
        affiliate_url: typeof affiliate_url === 'string' && affiliate_url.trim()
          ? affiliate_url.trim()
          : null,
        affiliate_program: typeof affiliate_program === 'string' && affiliate_program.trim()
          ? affiliate_program.trim()
          : null,
        tags: tags ?? [],
        featured: featured === true,
        published: published === true,
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ tool: data });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request. Please check the submitted information.' },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const supabase = createSupabaseServerClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: 'You must be signed in.' },
        { status: 401 }
      );
    }

    const { id, published } = await request.json();

    if (
      typeof id !== 'string' ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id) ||
      typeof published !== 'boolean'
    ) {
      return NextResponse.json(
        { error: 'Invalid tool ID or publishing status.' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('tools')
      .update({ published })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ tool: data });
  } catch {
    return NextResponse.json(
      { error: 'Could not update publishing status.' },
      { status: 400 }
    );
  }
    }
