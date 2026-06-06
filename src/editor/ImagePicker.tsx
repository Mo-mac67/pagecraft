import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Upload, X } from 'lucide-react';
import type { AssetRef } from '@/types/site';
import { fileToAsset } from '@/assets/resize';

export function ImagePicker({ value, onChange }: { value?: AssetRef; onChange: (a: AssetRef | undefined) => void }) {
  const { t } = useTranslation();
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function onFile(file?: File) {
    if (!file) return;
    setBusy(true);
    try {
      const asset = await fileToAsset(file);
      if (value?.alt) asset.alt = value.alt;
      onChange(asset);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900 p-2">
      {value?.src ? (
        <div className="relative">
          <img src={value.src} alt="" className="h-24 w-full rounded object-cover" />
          <button onClick={() => onChange(undefined)} className="absolute right-1 top-1 rounded bg-black/60 p-1 text-white hover:bg-black" title={t('props.remove')}>
            <X size={14} />
          </button>
        </div>
      ) : (
        <button onClick={() => ref.current?.click()} className="flex h-24 w-full flex-col items-center justify-center gap-1 rounded border border-dashed border-slate-600 text-slate-400 hover:border-brand hover:text-slate-200">
          <Upload size={18} />
          <span className="text-xs">{busy ? '…' : t('props.uploadImage')}</span>
        </button>
      )}
      {value?.src && (
        <input
          value={value.alt || ''}
          onChange={(e) => onChange({ ...value, alt: e.target.value })}
          placeholder="Alt text"
          className="mt-2 w-full rounded bg-slate-800 px-2 py-1 text-xs text-slate-200"
        />
      )}
      <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
    </div>
  );
}
