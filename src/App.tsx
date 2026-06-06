import { useEffect, useState } from 'react';
import { StartScreen } from './StartScreen';
import { Editor } from './Editor';
import { useEditor } from './store/siteStore';
import { loadSavedSite } from './store/persistence';
import type { Site } from './types/site';

export function App() {
  const site = useEditor((s) => s.site);
  const loadSite = useEditor((s) => s.loadSite);
  const [view, setView] = useState<'start' | 'editor'>('start');
  const [hasSaved, setHasSaved] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadSavedSite().then((saved) => {
      if (saved) {
        loadSite(saved);
        setHasSaved(true);
        setView('editor');
      }
      setReady(true);
    });
  }, [loadSite]);

  if (!ready) return <div className="grid min-h-screen place-items-center bg-slate-950 text-slate-500">…</div>;

  if (view === 'editor' && site) {
    return <Editor onTemplates={() => setView('start')} />;
  }

  return (
    <StartScreen
      hasSaved={hasSaved && !!site}
      onClose={site ? () => setView('editor') : undefined}
      onPick={(s: Site) => {
        loadSite(s);
        setHasSaved(true);
        setView('editor');
      }}
    />
  );
}
