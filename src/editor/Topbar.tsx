import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Monitor, Tablet, Smartphone, Undo2, Redo2, Download, UploadCloud, Palette, Check, LayoutGrid } from 'lucide-react';
import { useEditor, type Device } from '@/store/siteStore';
import { THEME_PRESETS } from '@/themes/presets';
import { setUiLocale, type UiLocale } from '@/i18n';
import i18n from '@/i18n';
import { exportZip } from '@/render/exportZip';
import { PublishModal } from './PublishModal';

export function Topbar({ onTemplates }: { onTemplates: () => void }) {
  const { t } = useTranslation();
  const site = useEditor((s) => s.site)!;
  const device = useEditor((s) => s.device);
  const setDevice = useEditor((s) => s.setDevice);
  const undo = useEditor((s) => s.undo);
  const redo = useEditor((s) => s.redo);
  const dirty = useEditor((s) => s.dirty);
  const canUndo = useEditor((s) => s.past.length > 0);
  const canRedo = useEditor((s) => s.future.length > 0);
  const [publishing, setPublishing] = useState(false);

  return (
    <header className="flex items-center gap-3 border-b border-slate-800 bg-slate-950 px-4 py-2 text-slate-200">
      <div className="flex items-center gap-2 font-bold text-white">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand text-white">P</span>
        <span className="hidden sm:inline">{t('app.name')}</span>
      </div>
      <button onClick={onTemplates} className="ml-1 flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-slate-300 hover:bg-slate-800">
        <LayoutGrid size={15} /> {t('topbar.templates')}
      </button>

      <div className="mx-auto flex items-center gap-1 rounded-lg bg-slate-900 p-1">
        <DeviceBtn cur={device} d="desktop" set={setDevice}><Monitor size={16} /></DeviceBtn>
        <DeviceBtn cur={device} d="tablet" set={setDevice}><Tablet size={16} /></DeviceBtn>
        <DeviceBtn cur={device} d="mobile" set={setDevice}><Smartphone size={16} /></DeviceBtn>
      </div>

      <div className="flex items-center gap-1">
        <button title={t('topbar.undo')} disabled={!canUndo} onClick={undo} className="rounded-lg p-2 hover:bg-slate-800 disabled:opacity-30"><Undo2 size={16} /></button>
        <button title={t('topbar.redo')} disabled={!canRedo} onClick={redo} className="rounded-lg p-2 hover:bg-slate-800 disabled:opacity-30"><Redo2 size={16} /></button>
        <ThemeMenu />
        <LangToggle />
        <span className="hidden md:inline px-2 text-xs text-slate-500">{dirty ? t('topbar.saving') : t('topbar.save')}</span>
        <button onClick={() => exportZip(site)} className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-sm hover:bg-slate-800">
          <Download size={15} /> <span className="hidden sm:inline">{t('topbar.export')}</span>
        </button>
        <button onClick={() => setPublishing(true)} className="flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:opacity-90">
          <UploadCloud size={15} /> {t('topbar.publish')}
        </button>
      </div>
      {publishing && <PublishModal onClose={() => setPublishing(false)} />}
    </header>
  );
}

function DeviceBtn({ cur, d, set, children }: { cur: Device; d: Device; set: (d: Device) => void; children: React.ReactNode }) {
  return <button onClick={() => set(d)} className={`rounded-md p-1.5 ${cur === d ? 'bg-brand text-white' : 'text-slate-400 hover:text-white'}`}>{children}</button>;
}

function ThemeMenu() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const theme = useEditor((s) => s.site!.theme);
  const setTheme = useEditor((s) => s.setTheme);
  return (
    <div className="relative">
      <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-1.5 rounded-lg p-2 hover:bg-slate-800" title={t('topbar.theme')}><Palette size={16} /></button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute end-0 z-20 mt-1 w-56 rounded-lg border border-slate-700 bg-slate-800 p-2 shadow-xl">
            <div className="px-2 pb-1 text-xs font-bold uppercase text-slate-500">{t('theme.presets')}</div>
            {THEME_PRESETS.map((p) => (
              <button key={p.id} onClick={() => { setTheme(p); }} className="flex w-full items-center justify-between rounded px-2 py-2 text-sm text-slate-200 hover:bg-slate-700">
                <span className="flex items-center gap-2">
                  <span className="flex gap-0.5">
                    {[p.colors.primary, p.colors.accent, p.colors.bg].map((c, i) => <span key={i} className="h-4 w-4 rounded-full border border-black/20" style={{ background: c }} />)}
                  </span>
                  {p.name}
                </span>
                {theme.id === p.id && <Check size={14} className="text-brand" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function LangToggle() {
  const cur = i18n.language as UiLocale;
  return (
    <div className="flex overflow-hidden rounded-lg border border-slate-700 text-xs">
      {(['en', 'fa'] as UiLocale[]).map((l) => (
        <button key={l} onClick={() => setUiLocale(l)} className={`px-2.5 py-1.5 font-semibold ${cur === l ? 'bg-brand text-white' : 'text-slate-400 hover:text-white'}`}>
          {l === 'en' ? 'EN' : 'فا'}
        </button>
      ))}
    </div>
  );
}
