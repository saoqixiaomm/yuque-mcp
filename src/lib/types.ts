/**
 * 语雀配置
 */
export interface YuqueConfig {
  baseUrl: string;
  cookie: string;
  namespace?: string; // 可选的默认知识库命名空间
}

/**
 * 语雀文档
 */
export interface YuqueDoc {
  id: number;
  slug: string;
  title: string;
  book_id: number;
  book: {
    id: number;
    type: string;
    slug: string;
    name: string;
    namespace: string;
  };
  user_id: number;
  user: {
    id: number;
    type: string;
    login: string;
    name: string;
    avatar_url: string;
  };
  format: string; // markdown, lake, etc.
  body: string;
  body_draft: string;
  body_html: string;
  public: number;
  status: number;
  view_status: number;
  created_at: string;
  updated_at: string;
  published_at: string;
  first_published_at: string;
  word_count: number;
  cover: string | null;
  description: string;
  custom_description: string;
  hits: number;
  likes_count: number;
  comments_count: number;
  content_updated_at: string;
}

/**
 * 语雀知识库文档列表项
 */
export interface YuqueDocListItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  user_id: number;
  book_id: number;
  format: string;
  public: number;
  status: number;
  created_at: string;
  updated_at: string;
  published_at: string;
  word_count: number;
  cover: string | null;
  hits: number;
  likes_count: number;
  comments_count: number;
}

/**
 * 语雀知识库
 */
export interface YuqueBook {
  id: number;
  type: string;
  slug: string;
  name: string;
  namespace: string;
  user_id: number;
  description: string;
  creator_id: number;
  public: number;
  items_count: number;
  likes_count: number;
  watches_count: number;
  created_at: string;
  updated_at: string;
  user: {
    id: number;
    type: string;
    login: string;
    name: string;
    avatar_url: string;
  };
}

/**
 * 语雀知识库目录项
 */
export interface YuqueTocItem {
  type: string; // DOC, TITLE, LINK
  slug?: string;
  title: string;
  uuid: string;
  url?: string;
  depth: number;
  child_uuid?: string;
  parent_uuid?: string;
  doc_id?: number;
  level?: number;
  id?: string;
  open_window?: number;
  visible?: number;
}

/**
 * 语雀搜索结果
 */
export interface YuqueSearchResult {
  total: number;
  data: YuqueDocListItem[];
}

/**
 * 语雀 API 响应
 */
export interface YuqueApiResponse<T> {
  data: T;
}

/**
 * 语雀 API 错误
 */
export interface YuqueError {
  message: string;
  status?: number;
}

