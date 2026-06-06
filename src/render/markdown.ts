import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({ html: false, linkify: true, typographer: true, breaks: true });

export function mdToHtml(src: string): string {
  return md.render(src || '');
}
