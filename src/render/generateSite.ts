import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import type { BlogPost, Page, Site } from '@/types/site';
import { PageRenderer } from './PageRenderer';
import { BLOCKS } from '@/blocks/registry';
import type { BlockCtx } from '@/blocks/Blocks';
import { themeVars, googleFontsHref } from './generateTheme';
import { mdToHtml } from './markdown';

export interface OutFile {
  path: string;
  text?: string;
  base64?: string; // for binary assets
}

const EXT: Record<string, string> = {
  'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png',
  'image/gif': 'gif', 'image/svg+xml': 'svg', 'image/avif': 'avif',
};

function join(base: string, rel: string) {
  const b = base.endsWith('/') ? base : base + '/';
  return b + rel.replace(/^\//, '');
}

/** Collect the builder's compiled CSS (Tailwind utilities + tokens) as text. */
function collectCss(): string {
  let css = '';
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      for (const rule of Array.from(sheet.cssRules)) css += rule.cssText + '\n';
    } catch { /* cross-origin */ }
  }
  return css;
}

/** Walk the site and pull out data-URL images into real files; rewrite srcs to paths. */
function extractAssets(site: Site): { site: Site; files: OutFile[] } {
  const clone: Site = JSON.parse(JSON.stringify(site));
  const files: OutFile[] = [];
  const seen = new Map<string, string>();

  const visit = (node: any) => {
    if (!node || typeof node !== 'object') return;
    if (typeof node.src === 'string' && node.src.startsWith('data:')) {
      let rel = seen.get(node.src);
      if (!rel) {
        const m = /^data:([^;]+);base64,(.*)$/.exec(node.src);
        const mime = m?.[1] || node.mime || 'image/webp';
        const ext = EXT[mime] || 'bin';
        rel = `assets/images/${node.id || 'img_' + files.length}.${ext}`;
        seen.set(node.src, rel);
        if (m) files.push({ path: rel, base64: m[2] });
      }
      node.src = join(site.meta.basePath, rel);
    }
    for (const k in node) if (k !== 'src') visit(node[k]);
  };
  visit(clone);
  return { site: clone, files };
}

function renderBlock(site: Site, blockType: keyof typeof BLOCKS, props: any): string {
  const ctx: BlockCtx = { basePath: site.meta.basePath, mode: 'view', posts: site.blog.posts, blogBase: site.blog.basePath };
  const Cmp = BLOCKS[blockType].component as any;
  return renderToStaticMarkup(createElement(Cmp, { props, theme: site.theme, ctx }));
}

function htmlDoc(site: Site, opts: { title: string; desc?: string; body: string }): string {
  const fonts = googleFontsHref(site.theme);
  const fontLink = fonts
    ? `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${fonts}">`
    : '';
  const css = join(site.meta.basePath, 'assets/styles.css');
  const theme = join(site.meta.basePath, 'assets/theme.css');
  return `<!doctype html>
<html lang="${site.meta.lang}" dir="${site.meta.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(opts.title)}</title>
<meta name="description" content="${esc(opts.desc || site.meta.description)}">
<meta property="og:title" content="${esc(opts.title)}">
<meta property="og:description" content="${esc(opts.desc || site.meta.description)}">
${site.meta.socialImage?.src ? `<meta property="og:image" content="${site.meta.socialImage.src}">` : ''}
${site.meta.favicon?.src ? `<link rel="icon" href="${site.meta.favicon.src}">` : ''}
${fontLink}
<link rel="stylesheet" href="${css}">
<link rel="stylesheet" href="${theme}">
</head>
<body>${opts.body}</body>
</html>`;
}

function esc(s: string): string {
  return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function pageBody(site: Site, page: Page): string {
  return renderToStaticMarkup(createElement(PageRenderer, { site, page, mode: 'view' as const }));
}

function pagePath(slug: string): string {
  return slug === '' ? 'index.html' : `${slug}/index.html`;
}

/** Generate the full static site as a list of output files. */
export function generateSite(rawSite: Site): OutFile[] {
  const { site, files: assetFiles } = extractAssets(rawSite);
  const out: OutFile[] = [];
  const base = site.meta.basePath;

  // shared assets
  out.push({ path: 'assets/styles.css', text: collectCss() });
  out.push({ path: 'assets/theme.css', text: `:root{${themeVars(site.theme)}}` });
  out.push(...assetFiles);

  // chrome from the home page (navbar + footer) reused on blog pages
  const home = site.pages.find((p) => p.slug === '') ?? site.pages[0];
  const navBlock = home?.blocks.find((b) => b.type === 'navbar');
  const footBlock = home?.blocks.find((b) => b.type === 'footer');
  const navHtml = navBlock ? renderBlock(site, 'navbar', navBlock.props) : '';
  const footHtml = footBlock ? renderBlock(site, 'footer', footBlock.props) : '';

  // pages
  const urls: string[] = [];
  for (const page of site.pages) {
    out.push({ path: pagePath(page.slug), text: htmlDoc(site, { title: page.seo.title || `${page.title} — ${site.meta.name}`, desc: page.seo.description, body: pageBody(site, page) }) });
    urls.push(join(base, page.slug === '' ? '' : page.slug + '/'));
  }

  // blog
  if (site.blog.enabled) {
    const bb = site.blog.basePath;
    const published = site.blog.posts.filter((p) => !p.draft);
    // auto blog index — only if no editable page already owns the /blog slug
    const hasBlogPage = site.pages.some((p) => p.slug === bb);
    if (!hasBlogPage) {
      const listBody = `<div class="bg-canvas font-body text-ink" dir="${site.meta.dir}">${navHtml}${renderBlock(site, 'blogList', { heading: site.blog.title, pageSize: 100, showExcerpt: true })}${footHtml}</div>`;
      out.push({ path: `${bb}/index.html`, text: htmlDoc(site, { title: `${site.blog.title} — ${site.meta.name}`, body: listBody }) });
      urls.push(join(base, bb + '/'));
    }
    // posts
    for (const post of published) {
      out.push({ path: `${bb}/${post.slug}/index.html`, text: htmlDoc(site, { title: post.seo.title || `${post.title} — ${site.meta.name}`, desc: post.excerpt, body: postBody(site, post, navHtml, footHtml) }) });
      urls.push(join(base, `${bb}/${post.slug}/`));
    }
    out.push({ path: `${bb}/feed.xml`, text: rss(site, published) });
  }

  // SEO files
  out.push({ path: 'sitemap.xml', text: sitemap(urls) });
  out.push({ path: 'robots.txt', text: `User-agent: *\nAllow: /\n` });
  out.push({ path: '.nojekyll', text: '' }); // serve folders/files as-is on GitHub Pages
  if (site.meta.customDomain) out.push({ path: 'CNAME', text: site.meta.customDomain });
  // editable source of truth
  out.push({ path: 'cms/site.json', text: JSON.stringify(rawSite, null, 2) });

  return out;
}

function postBody(site: Site, post: BlogPost, nav: string, foot: string): string {
  const date = new Date(post.publishedAt).toLocaleDateString();
  const cover = post.cover?.src ? `<img src="${post.cover.src}" alt="" class="mt-8 w-full rounded-theme object-cover" style="max-height:420px">` : '';
  return `<div class="bg-canvas font-body text-ink" dir="${site.meta.dir}">${nav}
<article class="mx-auto max-w-3xl px-6 py-16">
<a href="${join(site.meta.basePath, site.blog.basePath + '/')}" class="text-brand text-sm">← ${esc(site.blog.title)}</a>
<h1 class="mt-4 font-heading text-4xl font-extrabold text-ink">${esc(post.title)}</h1>
<div class="mt-2 text-muted text-sm">${date}${post.author ? ' · ' + esc(post.author) : ''}</div>
${cover}
<div class="pc-prose mt-8 text-ink">${mdToHtml(post.bodyMarkdown)}</div>
</article>${foot}</div>`;
}

function sitemap(urls: string[]): string {
  const items = urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>`;
}
function rss(site: Site, posts: BlogPost[]): string {
  const items = posts
    .map((p) => `<item><title>${esc(p.title)}</title><description>${esc(p.excerpt || '')}</description><pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate></item>`)
    .join('');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(site.blog.title)}</title><description>${esc(site.meta.description)}</description>${items}</channel></rss>`;
}
