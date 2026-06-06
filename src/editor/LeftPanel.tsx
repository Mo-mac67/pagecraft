import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Plus, ChevronUp, ChevronDown, Copy, Trash2, Eye, EyeOff, FileText, Newspaper, File,
} from 'lucide-react';
import { useEditor } from '@/store/siteStore';
import { BLOCK_ORDER, BLOCKS } from '@/blocks/registry';

export function LeftPanel() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<'pages' | 'blog'>('pages');
  return (
    <div className="flex h-full flex-col bg-slate-900 text-slate-200">
      <div className="flex border-b border-slate-800 text-sm">
        <Tab active={tab === 'pages'} onClick={() => setTab('pages')} icon={<File size={15} />} label={t('panel.pages')} />
        <Tab active={tab === 'blog'} onClick={() => setTab('blog')} icon={<Newspaper size={15} />} label={t('panel.blog')} />
      </div>
      <div className="flex-1 overflow-y-auto pc-scroll">{tab === 'pages' ? <PagesTab /> : <BlogTab />}</div>
    </div>
  );
}

function Tab({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button onClick={onClick} className={`flex flex-1 items-center justify-center gap-2 py-3 font-medium ${active ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}>
      {icon}{label}
    </button>
  );
}

function PagesTab() {
  const { t } = useTranslation();
  const site = useEditor((s) => s.site)!;
  const selectedPageId = useEditor((s) => s.selectedPageId);
  const selectPage = useEditor((s) => s.selectPage);
  const addPage = useEditor((s) => s.addPage);
  const deletePage = useEditor((s) => s.deletePage);
  const updatePageMeta = useEditor((s) => s.updatePageMeta);

  const page = site.pages.find((p) => p.id === selectedPageId);

  return (
    <div className="p-3">
      <SectionLabel label={t('panel.pages')} action={<button onClick={addPage} className="text-brand hover:opacity-80"><Plus size={16} /></button>} />
      <div className="space-y-1">
        {site.pages.map((p) => (
          <div key={p.id} className={`group flex items-center justify-between rounded-lg px-3 py-2 text-sm ${p.id === selectedPageId ? 'bg-brand text-white' : 'hover:bg-slate-800'}`}>
            <button onClick={() => selectPage(p.id)} className="flex flex-1 items-center gap-2 text-left">
              <FileText size={14} /> {p.title || '/' + p.slug}
            </button>
            {site.pages.length > 1 && (
              <button onClick={() => deletePage(p.id)} className="opacity-0 group-hover:opacity-100 hover:text-red-300"><Trash2 size={13} /></button>
            )}
          </div>
        ))}
      </div>

      {page && (
        <div className="mt-4 space-y-2 rounded-lg bg-slate-800/60 p-3">
          <input value={page.title} onChange={(e) => updatePageMeta(page.id, { title: e.target.value })} placeholder={t('props.title')} className="w-full rounded bg-slate-900 px-2 py-1.5 text-sm text-slate-100" />
          <div className="flex items-center gap-1 text-xs text-slate-400">/
            <input value={page.slug} onChange={(e) => updatePageMeta(page.id, { slug: e.target.value })} placeholder="home" className="flex-1 rounded bg-slate-900 px-2 py-1 text-slate-100" disabled={page.slug === '' && site.pages.indexOf(page) === 0} />
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-400"><input type="checkbox" checked={page.showInNav} onChange={(e) => updatePageMeta(page.id, { showInNav: e.target.checked })} className="accent-blue-500" />{t('props.showInNav')}</label>
        </div>
      )}

      <div className="mt-4">
        <SectionLabel label={t('panel.blocks')} />
        {page && <BlockList />}
        <AddBlock />
      </div>
    </div>
  );
}

function BlockList() {
  const { t } = useTranslation();
  const site = useEditor((s) => s.site)!;
  const pageId = useEditor((s) => s.selectedPageId);
  const selectedBlockId = useEditor((s) => s.selectedBlockId);
  const selectBlock = useEditor((s) => s.selectBlock);
  const moveBlock = useEditor((s) => s.moveBlock);
  const deleteBlock = useEditor((s) => s.deleteBlock);
  const duplicateBlock = useEditor((s) => s.duplicateBlock);
  const toggleVisible = useEditor((s) => s.toggleBlockVisible);

  const page = site.pages.find((p) => p.id === pageId)!;
  return (
    <div className="space-y-1">
      {page.blocks.map((b, i) => {
        const def = BLOCKS[b.type];
        const sel = b.id === selectedBlockId;
        return (
          <div key={b.id} className={`group flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm ${sel ? 'bg-brand/20 ring-1 ring-brand' : 'hover:bg-slate-800'}`}>
            <button onClick={() => selectBlock(b.id)} className={`flex flex-1 items-center gap-2 text-left ${b.visible === false ? 'opacity-50' : ''}`}>
              <def.icon size={14} className="text-slate-400" /> {t(def.labelKey)}
            </button>
            <div className="flex items-center opacity-0 group-hover:opacity-100">
              <IconBtn title={t('panel.moveUp')} onClick={() => moveBlock(i, i - 1)}><ChevronUp size={13} /></IconBtn>
              <IconBtn title={t('panel.moveDown')} onClick={() => moveBlock(i, i + 1)}><ChevronDown size={13} /></IconBtn>
              <IconBtn title={b.visible === false ? t('panel.show') : t('panel.hide')} onClick={() => toggleVisible(b.id)}>{b.visible === false ? <EyeOff size={13} /> : <Eye size={13} />}</IconBtn>
              <IconBtn title={t('panel.duplicate')} onClick={() => duplicateBlock(b.id)}><Copy size={13} /></IconBtn>
              <IconBtn title={t('panel.delete')} onClick={() => deleteBlock(b.id)}><Trash2 size={13} /></IconBtn>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AddBlock() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const addBlock = useEditor((s) => s.addBlock);
  return (
    <div className="relative mt-2">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-center gap-1 rounded-lg bg-brand py-2 text-sm font-semibold text-white hover:opacity-90">
        <Plus size={15} /> {t('panel.addBlock')}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute z-20 mt-1 max-h-80 w-full overflow-y-auto rounded-lg border border-slate-700 bg-slate-800 p-1 shadow-xl pc-scroll">
            {BLOCK_ORDER.map((type) => {
              const def = BLOCKS[type];
              return (
                <button key={type} onClick={() => { addBlock(type); setOpen(false); }} className="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm text-slate-200 hover:bg-slate-700">
                  <def.icon size={15} className="text-brand" /> {t(def.labelKey)}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function BlogTab() {
  const { t } = useTranslation();
  const site = useEditor((s) => s.site)!;
  const addPost = useEditor((s) => s.addPost);
  const deletePost = useEditor((s) => s.deletePost);
  const updatePost = useEditor((s) => s.updatePost);
  const [editing, setEditing] = useState<string | null>(null);
  const post = site.blog.posts.find((p) => p.id === editing);

  return (
    <div className="p-3">
      <SectionLabel label={t('panel.blog')} action={<button onClick={addPost} className="text-brand hover:opacity-80"><Plus size={16} /></button>} />
      <div className="space-y-1">
        {site.blog.posts.map((p) => (
          <div key={p.id} className={`group flex items-center justify-between rounded-lg px-3 py-2 text-sm ${p.id === editing ? 'bg-brand/20 ring-1 ring-brand' : 'hover:bg-slate-800'}`}>
            <button onClick={() => setEditing(p.id)} className="flex-1 text-left">{p.title}{p.draft && <span className="ml-2 text-[10px] text-amber-400">draft</span>}</button>
            <button onClick={() => deletePost(p.id)} className="opacity-0 group-hover:opacity-100 hover:text-red-300"><Trash2 size={13} /></button>
          </div>
        ))}
        {site.blog.posts.length === 0 && <p className="px-2 py-4 text-xs text-slate-500">No posts yet.</p>}
      </div>

      {post && (
        <div className="mt-4 space-y-2 rounded-lg bg-slate-800/60 p-3">
          <input value={post.title} onChange={(e) => updatePost(post.id, { title: e.target.value })} placeholder={t('props.title')} className="w-full rounded bg-slate-900 px-2 py-1.5 text-sm text-slate-100" />
          <input value={post.excerpt || ''} onChange={(e) => updatePost(post.id, { excerpt: e.target.value })} placeholder="Excerpt" className="w-full rounded bg-slate-900 px-2 py-1.5 text-sm text-slate-100" />
          <textarea value={post.bodyMarkdown} onChange={(e) => updatePost(post.id, { bodyMarkdown: e.target.value })} rows={12} className="w-full rounded bg-slate-900 px-2 py-1.5 font-mono text-xs text-slate-100" />
          <label className="flex items-center gap-2 text-xs text-slate-400"><input type="checkbox" checked={post.draft} onChange={(e) => updatePost(post.id, { draft: e.target.checked })} className="accent-blue-500" />Draft</label>
        </div>
      )}
    </div>
  );
}

function SectionLabel({ label, action }: { label: string; action?: React.ReactNode }) {
  return <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wide text-slate-500">{label}{action}</div>;
}
function IconBtn({ children, title, onClick }: { children: React.ReactNode; title: string; onClick: () => void }) {
  return <button title={title} onClick={onClick} className="rounded p-1 text-slate-400 hover:bg-slate-700 hover:text-white">{children}</button>;
}
