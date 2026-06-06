import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { BlockInstance, BlockType, BlogPost, Page, Site, Theme } from '@/types/site';
import { createBlock } from '@/blocks/registry';
import { uid, slugify } from '@/lib/uid';

export type Device = 'desktop' | 'tablet' | 'mobile';

interface EditorState {
  site: Site | null;
  selectedPageId: string | null;
  selectedBlockId: string | null;
  device: Device;
  dirty: boolean;
  past: Site[];
  future: Site[];

  loadSite: (site: Site, opts?: { resetHistory?: boolean }) => void;
  setDevice: (d: Device) => void;
  selectPage: (id: string) => void;
  selectBlock: (id: string | null) => void;

  addBlock: (type: BlockType) => void;
  deleteBlock: (id: string) => void;
  duplicateBlock: (id: string) => void;
  moveBlock: (from: number, to: number) => void;
  toggleBlockVisible: (id: string) => void;
  updateBlock: (id: string, recipe: (props: any) => void) => void;

  addPage: () => void;
  deletePage: (id: string) => void;
  updatePageMeta: (id: string, patch: Partial<Pick<Page, 'title' | 'slug' | 'showInNav'>>) => void;
  reorderPages: (from: number, to: number) => void;

  setTheme: (theme: Theme) => void;
  updateMeta: (patch: Partial<Site['meta']>) => void;

  addPost: () => void;
  deletePost: (id: string) => void;
  updatePost: (id: string, patch: Partial<BlogPost>) => void;

  undo: () => void;
  redo: () => void;
  markSaved: () => void;
}

const HISTORY_LIMIT = 50;
const clone = <T,>(o: T): T => JSON.parse(JSON.stringify(o));

export const useEditor = create<EditorState>()(
  immer((set, get) => {
    // snapshot current site into history before a mutation
    const snapshot = (s: EditorState) => {
      if (!s.site) return;
      s.past.push(clone(s.site));
      if (s.past.length > HISTORY_LIMIT) s.past.shift();
      s.future = [];
      s.dirty = true;
    };
    const curPage = (s: EditorState): Page | undefined =>
      s.site?.pages.find((p) => p.id === s.selectedPageId);

    return {
      site: null,
      selectedPageId: null,
      selectedBlockId: null,
      device: 'desktop',
      dirty: false,
      past: [],
      future: [],

      loadSite: (site, opts) =>
        set((s) => {
          s.site = site;
          s.selectedPageId = site.pages[0]?.id ?? null;
          s.selectedBlockId = null;
          if (opts?.resetHistory !== false) { s.past = []; s.future = []; }
          s.dirty = false;
        }),

      setDevice: (d) => set((s) => { s.device = d; }),
      selectPage: (id) => set((s) => { s.selectedPageId = id; s.selectedBlockId = null; }),
      selectBlock: (id) => set((s) => { s.selectedBlockId = id; }),

      addBlock: (type) =>
        set((s) => {
          const p = curPage(s); if (!p) return;
          snapshot(s);
          const blk = createBlock(type);
          // insert before footer if present, else append
          const footerIdx = p.blocks.findIndex((b) => b.type === 'footer');
          if (footerIdx >= 0 && type !== 'footer') p.blocks.splice(footerIdx, 0, blk);
          else p.blocks.push(blk);
          s.selectedBlockId = blk.id;
        }),

      deleteBlock: (id) =>
        set((s) => {
          const p = curPage(s); if (!p) return;
          snapshot(s);
          p.blocks = p.blocks.filter((b) => b.id !== id);
          if (s.selectedBlockId === id) s.selectedBlockId = null;
        }),

      duplicateBlock: (id) =>
        set((s) => {
          const p = curPage(s); if (!p) return;
          const idx = p.blocks.findIndex((b) => b.id === id);
          if (idx < 0) return;
          snapshot(s);
          const copy: BlockInstance = clone(p.blocks[idx]);
          copy.id = uid('blk');
          p.blocks.splice(idx + 1, 0, copy);
          s.selectedBlockId = copy.id;
        }),

      moveBlock: (from, to) =>
        set((s) => {
          const p = curPage(s); if (!p) return;
          if (from === to || from < 0 || to < 0 || from >= p.blocks.length || to >= p.blocks.length) return;
          snapshot(s);
          const [m] = p.blocks.splice(from, 1);
          p.blocks.splice(to, 0, m);
        }),

      toggleBlockVisible: (id) =>
        set((s) => {
          const p = curPage(s); if (!p) return;
          const b = p.blocks.find((x) => x.id === id); if (!b) return;
          snapshot(s);
          b.visible = b.visible === false;
        }),

      updateBlock: (id, recipe) =>
        set((s) => {
          const p = curPage(s); if (!p) return;
          const b = p.blocks.find((x) => x.id === id); if (!b) return;
          snapshot(s);
          recipe(b.props);
        }),

      addPage: () =>
        set((s) => {
          if (!s.site) return;
          snapshot(s);
          const n = s.site.pages.length;
          const page: Page = {
            id: uid('pg'), slug: 'page-' + (n + 1), title: 'New Page', seo: {}, showInNav: true,
            blocks: [createBlock('navbar'), createBlock('hero'), createBlock('footer')],
          };
          s.site.pages.push(page);
          s.selectedPageId = page.id;
          s.selectedBlockId = null;
        }),

      deletePage: (id) =>
        set((s) => {
          if (!s.site || s.site.pages.length <= 1) return;
          snapshot(s);
          s.site.pages = s.site.pages.filter((p) => p.id !== id);
          if (s.selectedPageId === id) s.selectedPageId = s.site.pages[0].id;
        }),

      updatePageMeta: (id, patch) =>
        set((s) => {
          const p = s.site?.pages.find((x) => x.id === id); if (!p) return;
          snapshot(s);
          if (patch.title !== undefined) p.title = patch.title;
          if (patch.slug !== undefined) p.slug = slugify(patch.slug);
          if (patch.showInNav !== undefined) p.showInNav = patch.showInNav;
        }),

      reorderPages: (from, to) =>
        set((s) => {
          if (!s.site) return;
          snapshot(s);
          const [m] = s.site.pages.splice(from, 1);
          s.site.pages.splice(to, 0, m);
        }),

      setTheme: (theme) => set((s) => { if (!s.site) return; snapshot(s); s.site.theme = clone(theme); }),
      updateMeta: (patch) => set((s) => { if (!s.site) return; snapshot(s); Object.assign(s.site.meta, patch); }),

      addPost: () =>
        set((s) => {
          if (!s.site) return;
          snapshot(s);
          s.site.blog.posts.unshift({
            id: uid('post'), slug: 'new-post-' + uid(''), title: 'New Post', excerpt: '',
            bodyMarkdown: '# New Post\n\nStart writing…', tags: [], author: 'Admin',
            publishedAt: new Date().toISOString(), draft: true, seo: {},
          });
        }),

      deletePost: (id) => set((s) => { if (!s.site) return; snapshot(s); s.site.blog.posts = s.site.blog.posts.filter((p) => p.id !== id); }),

      updatePost: (id, patch) =>
        set((s) => {
          const post = s.site?.blog.posts.find((p) => p.id === id); if (!post) return;
          snapshot(s);
          if (patch.slug !== undefined) patch.slug = slugify(patch.slug);
          Object.assign(post, patch);
        }),

      undo: () =>
        set((s) => {
          if (!s.past.length || !s.site) return;
          s.future.push(clone(s.site));
          s.site = s.past.pop()!;
          s.dirty = true;
        }),
      redo: () =>
        set((s) => {
          if (!s.future.length || !s.site) return;
          s.past.push(clone(s.site));
          s.site = s.future.pop()!;
          s.dirty = true;
        }),

      markSaved: () => set((s) => { s.dirty = false; }),
    };
  }),
);
