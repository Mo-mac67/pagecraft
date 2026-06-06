import type { BlockInstance, BlockType, Blog, Page, Site, BlockPropsMap } from '@/types/site';
import { createBlock } from '@/blocks/registry';
import { themeById } from '@/themes/presets';
import { uid } from '@/lib/uid';

export function block<T extends BlockType>(type: T, props?: Partial<BlockPropsMap[T]>): BlockInstance {
  const b = createBlock(type);
  if (props) b.props = { ...(b.props as object), ...(props as object) } as BlockInstance['props'];
  return b;
}

export function page(slug: string, title: string, blocks: BlockInstance[], showInNav = true): Page {
  return { id: uid('pg'), slug, title, seo: {}, showInNav, blocks };
}

export function site(opts: {
  name: string; description?: string; themeId: string; dir?: 'ltr' | 'rtl'; lang?: string;
  pages: Page[]; blog?: Partial<Blog>;
}): Site {
  return {
    schemaVersion: 1,
    meta: {
      name: opts.name,
      description: opts.description ?? '',
      lang: opts.lang ?? 'en',
      dir: opts.dir ?? 'ltr',
      basePath: '/',
    },
    theme: themeById(opts.themeId),
    pages: opts.pages,
    blog: {
      enabled: true, basePath: 'blog', title: 'Blog', posts: [],
      ...opts.blog,
    },
  };
}

export function samplePosts(author: string): Blog['posts'] {
  const now = Date.now();
  const mk = (i: number, title: string, excerpt: string) => ({
    id: uid('post'), slug: title.toLowerCase().replace(/[^\w]+/g, '-'),
    title, excerpt, bodyMarkdown: `# ${title}\n\n${excerpt}\n\nWrite the full story here. Markdown is supported.`,
    tags: ['news'], author, publishedAt: new Date(now - i * 86400000).toISOString(), draft: false, seo: {},
  });
  return [
    mk(0, 'Welcome to our new site', 'We just launched — here is what is new.'),
    mk(1, 'Behind the scenes', 'A look at how we work and what we value.'),
    mk(2, 'Tips and tricks', 'Get the most out of working with us.'),
  ];
}
