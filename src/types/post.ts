export interface Post {
  id: string;
  title: string;
  body: string;
  status: 'DRAFT' | 'PUBLISHED';
  author_id: string;
  tags: string[] | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface PostListItem {
  id: string;
  title: string;
  excerpt: string;
  tags: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface PostsResponse {
  posts: PostListItem[];
  total: number;
  page: number;
  limit: number;
}