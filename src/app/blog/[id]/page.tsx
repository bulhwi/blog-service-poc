import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { Post } from '@/types/post';

async function getPost(id: string): Promise<Post | null> {
  const { data: post, error } = await supabase
    .from('contents')
    .select('*')
    .eq('id', id)
    .eq('status', 'PUBLISHED')
    .single();

  if (error) {
    console.error('Error fetching post:', error);
    return null;
  }

  return post;
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// 간단한 마크다운 -> HTML 변환
function parseMarkdown(content: string): string {
  return content
    // 이미지 처리 (![alt](url) 형식)
    .replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" class="w-full max-w-2xl mx-auto rounded-lg my-6" loading="lazy" />')
    .replace(/^### (.*$)/gm, '<h3 class="text-xl font-semibold mt-6 mb-3">$1</h3>')
    .replace(/^## (.*$)/gm, '<h2 class="text-2xl font-semibold mt-8 mb-4">$1</h2>')
    .replace(/^# (.*$)/gm, '<h1 class="text-3xl font-bold mt-8 mb-4">$1</h1>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^\- (.*$)/gm, '<li class="ml-4">$1</li>')
    .replace(/^\d+\. (.*$)/gm, '<li class="ml-4 list-decimal">$1</li>')
    .replace(/\n\n/g, '</p><p class="mb-4">')
    .replace(/\n/g, '<br/>');
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <section className="bg-white py-12 lg:py-16">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/blog">
          <Button variant="ghost" className="mb-6 -ml-4 text-gray-600 hover:text-[#1d0905]">
            ← 목록으로
          </Button>
        </Link>

        <header className="mb-8 border-b border-gray-200 pb-8">
          <h1
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#181d27] mb-4"
            style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, sans-serif' }}
          >
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-gray-500">
            <time>{formatDate(post.updated_at)}</time>
          </div>
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </header>

        <div
          className="prose prose-lg max-w-none text-gray-800 prose-headings:text-[#181d27]"
          style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, sans-serif' }}
          dangerouslySetInnerHTML={{
            __html: `<p class="mb-4">${parseMarkdown(post.body)}</p>`,
          }}
        />
      </article>
    </section>
  );
}
