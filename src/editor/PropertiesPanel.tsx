import { createContext, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Trash2 } from 'lucide-react';
import { useEditor } from '@/store/siteStore';
import { BLOCKS, type Field } from '@/blocks/registry';
import { getByPath, setByPath, defaultObject, type Path } from '@/lib/path';
import { ImagePicker } from './ImagePicker';
import { uid } from '@/lib/uid';
import type { AssetRef } from '@/types/site';

interface Ctx { props: any; commit: (recipe: (draft: any) => void) => void }
const PropsCtx = createContext<Ctx>({ props: {}, commit: () => {} });

const inputCls = 'w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:border-brand outline-none';
const labelCls = 'block text-xs font-medium text-slate-400 mb-1';

export function PropertiesPanel() {
  const { t } = useTranslation();
  const site = useEditor((s) => s.site)!;
  const pageId = useEditor((s) => s.selectedPageId);
  const blockId = useEditor((s) => s.selectedBlockId);
  const updateBlock = useEditor((s) => s.updateBlock);

  const page = site.pages.find((p) => p.id === pageId);
  const block = page?.blocks.find((b) => b.id === blockId);

  if (!block) {
    return <div className="p-5 text-sm text-slate-400">{t('panel.noSelection')}</div>;
  }
  const def = BLOCKS[block.type];
  const commit = (recipe: (draft: any) => void) => updateBlock(block.id, recipe);

  return (
    <PropsCtx.Provider value={{ props: block.props, commit }}>
      <div className="p-4">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-200">
          <def.icon size={16} className="text-brand" />
          {t(def.labelKey)}
        </div>
        <div className="space-y-4">
          {def.fields.map((f) => (
            <FieldView key={f.key} field={f} path={[f.key]} />
          ))}
        </div>
      </div>
    </PropsCtx.Provider>
  );
}

function FieldView({ field, path }: { field: Field; path: Path }) {
  const { props, commit } = useContext(PropsCtx);
  const value = getByPath(props, path);
  const set = (v: any) => commit((d) => setByPath(d, path, v));

  switch (field.kind) {
    case 'text':
      return <Labeled label={field.label}><input className={inputCls} value={value ?? ''} onChange={(e) => set(e.target.value)} /></Labeled>;
    case 'textarea':
      return <Labeled label={field.label}><textarea className={inputCls} rows={3} value={value ?? ''} onChange={(e) => set(e.target.value)} /></Labeled>;
    case 'markdown':
      return <Labeled label={field.label}><textarea className={`${inputCls} font-mono`} rows={10} value={value ?? ''} onChange={(e) => set(e.target.value)} /></Labeled>;
    case 'number':
      return <Labeled label={field.label}><input type="number" className={inputCls} value={value ?? 0} onChange={(e) => set(Number(e.target.value))} /></Labeled>;
    case 'boolean':
      return (
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" checked={!!value} onChange={(e) => set(e.target.checked)} className="h-4 w-4 accent-blue-500" />
          {field.label}
        </label>
      );
    case 'select':
      return (
        <Labeled label={field.label}>
          <select className={inputCls} value={value} onChange={(e) => { const raw = e.target.value; const opt = field.options.find((o) => String(o.value) === raw); set(opt ? opt.value : raw); }}>
            {field.options.map((o) => <option key={String(o.value)} value={String(o.value)}>{o.label}</option>)}
          </select>
        </Labeled>
      );
    case 'image':
      return <Labeled label={field.label}><ImagePicker value={value as AssetRef} onChange={(a) => set(a)} /></Labeled>;
    case 'imageList': {
      const arr: AssetRef[] = value ?? [];
      return (
        <div>
          <div className={labelCls}>{field.label}</div>
          <div className="grid grid-cols-2 gap-2">
            {arr.map((_, i) => (
              <div key={i} className="relative">
                <ImagePicker value={arr[i]} onChange={(a) => commit((d) => { const list = getByPath(d, path); if (a) list[i] = a; else list.splice(i, 1); })} />
              </div>
            ))}
          </div>
          <AddBtn label={field.addLabel} onClick={() => commit((d) => getByPath(d, path).push({ id: uid('img'), src: '', alt: '' }))} />
        </div>
      );
    }
    case 'group':
      return (
        <div className="rounded-lg border border-slate-700 p-3">
          <div className={labelCls}>{field.label}</div>
          <div className="space-y-3">
            {field.subFields.map((sf) => <FieldView key={sf.key} field={sf} path={[...path, sf.key]} />)}
          </div>
        </div>
      );
    case 'list': {
      const arr: any[] = value ?? [];
      return (
        <div>
          <div className={labelCls}>{field.label}</div>
          <div className="space-y-2">
            {arr.map((item, i) => (
              <div key={i} className="rounded-lg border border-slate-700 bg-slate-900/60 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs text-slate-400">{field.titleKey ? String(item[field.titleKey] ?? '') || `#${i + 1}` : `#${i + 1}`}</span>
                  <button onClick={() => commit((d) => getByPath(d, path).splice(i, 1))} className="text-slate-500 hover:text-red-400"><Trash2 size={14} /></button>
                </div>
                <div className="space-y-3">
                  {field.itemFields.map((sf) => <FieldView key={sf.key} field={sf} path={[...path, i, sf.key]} />)}
                </div>
              </div>
            ))}
          </div>
          <AddBtn label={field.addLabel} onClick={() => commit((d) => getByPath(d, path).push(defaultObject(field.itemFields)))} />
        </div>
      );
    }
  }
}

function Labeled({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className={labelCls}>{label}</label>{children}</div>;
}
function AddBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-slate-600 py-2 text-xs text-slate-400 hover:border-brand hover:text-slate-200">
      <Plus size={14} /> {label}
    </button>
  );
}
