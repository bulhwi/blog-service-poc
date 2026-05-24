import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';

interface PostListItem {
  id: string;
  title: string;
  body: string;
  tags: string[] | null;
  created_at: string;
  updated_at: string;
}

async function getPosts(): Promise<{ posts: PostListItem[]; total: number }> {
  const { data: posts, error, count } = await supabase
    .from('contents')
    .select('id, title, body, tags, created_at, updated_at', { count: 'exact' })
    .eq('status', 'PUBLISHED')
    .order('updated_at', { ascending: false })
    .limit(20);

  if (error) {
    console.error('Error fetching posts:', error);
    return { posts: [], total: 0 };
  }

  return { posts: posts || [], total: count || 0 };
}

function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return '오늘';
  if (diffDays === 1) return '어제';
  if (diffDays < 7) return `${diffDays}일 전`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}주 전`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}개월 전`;
  return `${Math.floor(diffDays / 365)}년 전`;
}

function getExcerpt(body: string, length: number = 80): string {
  const textOnly = body?.replace(/!\[.*?\]\(.*?\)/g, '').replace(/[#*_`\[\]]/g, '').replace(/\n+/g, ' ').trim();
  const trimmed = textOnly?.substring(0, length).trim();
  return trimmed?.length >= length ? trimmed + '...' : trimmed;
}

function getFirstImage(body: string): string | null {
  const match = body?.match(/!\[.*?\]\((.*?)\)/);
  return match ? match[1] : null;
}

// 제목 기반으로 일관된 그라데이션 생성
function getGradientFromTitle(title: string): string {
  const gradients = [
    'from-[#1d0905] to-[#3d1915]',
    'from-stone-800 to-stone-600',
    'from-slate-800 to-slate-600',
    'from-zinc-800 to-zinc-600',
    'from-neutral-800 to-neutral-600',
    'from-[#2d1a15] to-[#4a2820]',
  ];

  const hash = title?.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) || 0;
  return gradients[hash % gradients.length];
}

function getTitlePreview(title: string, maxLength: number = 30): string {
  return title?.length > maxLength ? title.substring(0, maxLength) + '...' : title;
}

export default async function BlogListPage() {
  const { posts, total } = await getPosts();

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Header */}
        <header className="mb-8">
          <h1
            className="text-2xl sm:text-3xl font-bold text-[#181d27] mb-1"
            style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, sans-serif' }}
          >
            블로그
          </h1>
          <p className="text-gray-500 text-sm">
            총 {total}개의 글
          </p>
        </header>

        {posts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-500">아직 발행된 글이 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {posts.map((post) => {
              const thumbnailUrl = getFirstImage(post.body);

              return (
                <Link key={post.id} href={`/blog/${post.id}`} className="group">
                  <article className="bg-white rounded-xl border border-gray-200 overflow-hidden h-full flex flex-col transition-all duration-200 hover:shadow-md hover:border-gray-300">
                    {/* Thumbnail */}
                    {thumbnailUrl ? (
                      <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                        <img
                          src={thumbnailUrl}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className={`aspect-[16/10] bg-gradient-to-br ${getGradientFromTitle(post.title)} p-5 flex items-end`}>
                        <p
                          className="text-white/90 text-lg sm:text-xl font-semibold leading-tight line-clamp-2"
                          style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, sans-serif' }}
                        >
                          {getTitlePreview(post.title, 40)}
                        </p>
                      </div>
                    )}

                    {/* Content */}
                    <div className="p-4 flex-1 flex flex-col">
                      <h2
                        className="text-[15px] font-semibold text-[#181d27] mb-2 line-clamp-2 group-hover:text-[#1d0905] transition-colors leading-snug"
                        style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, sans-serif' }}
                      >
                        {post.title}
                      </h2>

                      <p className="text-gray-500 text-[13px] mb-3 line-clamp-2 leading-relaxed flex-1">
                        {getExcerpt(post.body)}
                      </p>

                      {/* Tags */}
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {post.tags.slice(0, 2).map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="bg-gray-100 text-gray-500 text-[11px] font-normal px-2 py-0.5"
                            >
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {/* Meta */}
                      <div className="text-[12px] text-gray-400 pt-3 border-t border-gray-100">
                        <span>{formatRelativeDate(post.updated_at)}</span>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// 연오재 <-> gateway(api 연오재토큰) <-> blog.com/연오재,
// 병원-1 <-> blog.com/병원-1
// blog.com/병원-2
// blog.com/병원-3

// next -> middleware (
//    req 인입(blog.com) -> 토큰별(연오재토큰) rewrite 처리
//      else 404
// )