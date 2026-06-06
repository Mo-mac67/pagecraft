import type { Site } from '@/types/site';
import { uid } from '@/lib/uid';
import { themeById } from '@/themes/presets';
import { createBlock } from '@/blocks/registry';

/** A minimal but complete starter site (used by "Blank site"). */
export function blankSite(): Site {
  const navbar = createBlock('navbar');
  const hero = createBlock('hero');
  const features = createBlock('features');
  const cta = createBlock('cta');
  const footer = createBlock('footer');

  const aboutText = createBlock('richText');
  const aboutFooter = createBlock('footer');
  const aboutNav = createBlock('navbar');

  const contactNav = createBlock('navbar');
  const contact = createBlock('contact');
  const contactFooter = createBlock('footer');

  return {
    schemaVersion: 1,
    meta: {
      name: 'My Site',
      description: 'A website built with Pagecraft.',
      lang: 'en',
      dir: 'ltr',
      basePath: '/',
    },
    theme: themeById('aurora'),
    pages: [
      { id: uid('pg'), slug: '', title: 'Home', seo: {}, showInNav: true, blocks: [navbar, hero, features, cta, footer] },
      { id: uid('pg'), slug: 'about', title: 'About', seo: {}, showInNav: true, blocks: [aboutNav, aboutText, aboutFooter] },
      { id: uid('pg'), slug: 'contact', title: 'Contact', seo: {}, showInNav: true, blocks: [contactNav, contact, contactFooter] },
    ],
    blog: {
      enabled: true,
      basePath: 'blog',
      title: 'Blog',
      posts: [
        {
          id: uid('post'), slug: 'hello-world', title: 'Hello, world',
          excerpt: 'The first post on this brand-new site.',
          bodyMarkdown: '# Hello, world\n\nThis is your first blog post. Edit or delete it, then start writing!\n\n- Markdown supported\n- Add images and links\n',
          tags: ['news'], author: 'Admin', publishedAt: new Date().toISOString(), draft: false, seo: {},
        },
      ],
    },
  };
}
