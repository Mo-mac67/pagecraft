import { Topbar } from '@/editor/Topbar';
import { LeftPanel } from '@/editor/LeftPanel';
import { Canvas } from '@/editor/Canvas';
import { PropertiesPanel } from '@/editor/PropertiesPanel';
import { useTranslation } from 'react-i18next';

export function Editor({ onTemplates }: { onTemplates: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="flex h-screen flex-col bg-slate-950">
      <Topbar onTemplates={onTemplates} />
      <div className="flex min-h-0 flex-1">
        <aside className="w-72 shrink-0 border-e border-slate-800">
          <LeftPanel />
        </aside>
        <main className="min-w-0 flex-1">
          <Canvas />
        </main>
        <aside className="w-80 shrink-0 overflow-y-auto border-s border-slate-800 bg-slate-900 pc-scroll">
          <div className="border-b border-slate-800 px-4 py-3 text-sm font-bold uppercase tracking-wide text-slate-400">{t('panel.properties')}</div>
          <PropertiesPanel />
        </aside>
      </div>
    </div>
  );
}
