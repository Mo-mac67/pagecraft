import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { TEMPLATES } from '@/templates';
import { themeById } from '@/themes/presets';
import { setUiLocale } from '@/i18n';
import i18n from '@/i18n';
import type { Site } from '@/types/site';

export function StartScreen({ onPick, onClose, hasSaved }: { onPick: (site: Site) => void; onClose?: () => void; hasSaved?: boolean }) {
  const { t } = useTranslation();
  const cur = i18n.language;
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2 text-xl font-extrabold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-white">P</span> {t('app.name')}
          <span className="ml-2 hidden text-sm font-normal text-slate-400 sm:inline">— {t('app.tagline')}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex overflow-hidden rounded-lg border border-slate-700 text-xs">
            {(['en', 'fa'] as const).map((l) => (
              <button key={l} onClick={() => setUiLocale(l)} className={`px-3 py-1.5 font-semibold ${cur === l ? 'bg-brand text-white' : 'text-slate-400'}`}>{l === 'en' ? 'EN' : 'فا'}</button>
            ))}
          </div>
          {hasSaved && onClose && <button onClick={onClose} className="rounded-lg border border-slate-700 px-4 py-1.5 text-sm hover:bg-slate-800">{t('start.continue')}</button>}
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <h1 className="text-3xl font-extrabold">{t('start.title')}</h1>
        <p className="mt-2 text-slate-400">{t('start.subtitle')}</p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((tpl) => {
            const th = themeById(tpl.themeId);
            return (
              <button key={tpl.id} onClick={() => onPick(tpl.build())} className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-left transition hover:border-brand hover:shadow-xl">
                <div className="relative h-40 overflow-hidden" style={{ background: th.colors.bg }}>
                  <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${th.colors.primary}33, ${th.colors.accent}33)` }} />
                  <div className="absolute inset-x-5 top-6">
                    <div className="h-3 w-24 rounded" style={{ background: th.colors.primary }} />
                    <div className="mt-2 h-2 w-36 rounded" style={{ background: th.colors.muted }} />
                    <div className="mt-4 h-7 w-24 rounded-lg" style={{ background: th.colors.primary }} />
                  </div>
                  <div className="absolute bottom-3 end-4 flex gap-1">
                    {[th.colors.primary, th.colors.accent, th.colors.secondary].map((c, i) => <span key={i} className="h-4 w-4 rounded-full border border-black/10" style={{ background: c }} />)}
                  </div>
                </div>
                <div className="flex items-center justify-between p-4">
                  <div>
                    <div className="font-bold">{tpl.name}</div>
                    <div className="text-xs text-slate-500">{tpl.category}</div>
                  </div>
                  <span className="flex items-center gap-1 text-sm text-brand opacity-0 transition group-hover:opacity-100">{t('start.use')} <ArrowRight size={14} /></span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <footer className="px-6 py-10 text-center text-xs text-slate-600">Pagecraft · MIT · Free & open source</footer>
    </div>
  );
}
