import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');
  const offset = (page - 1) * limit;

  // 발행된 글만 조회 (PUBLISHED)
  const { data: posts, error, count } = await supabase
    .from('contents')
    .select('id, title, body, tags, created_at, updated_at', { count: 'exact' })
    .eq('status', 'PUBLISHED')
    .order('updated_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // excerpt 생성 (본문 앞 150자)
  const postsWithExcerpt = posts?.map((post) => ({
    id: post.id,
    title: post.title,
    excerpt: post.body?.substring(0, 150).replace(/[#*_`]/g, '') + '...',
    tags: post.tags,
    created_at: post.created_at,
    updated_at: post.updated_at,
  }));

  return NextResponse.json({
    posts: postsWithExcerpt || [],
    total: count || 0,
    page,
    limit,
  });
}
