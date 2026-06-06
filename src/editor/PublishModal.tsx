import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Github, ExternalLink, LogOut, Loader2 } from 'lucide-react';
import { useEditor } from '@/store/siteStore';
import { getToken, setToken, clearToken, TOKEN_CREATE_URL } from '@/github/auth';
import { getUser, publishSite, type PublishResult } from '@/github/publish';
import { slugify } from '@/lib/uid';

export function PublishModal({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const site = useEditor((s) => s.site)!;
  const [token, setTok] = useState(getToken() || '');
  const [remember, setRemember] = useState(!!localStorage.getItem('pc-gh-token'));
  const [user, setUser] = useState<string | null>(null);
  const [repo, setRepo] = useState(slugify(site.meta.name) || 'my-site');
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState<PublishResult | null>(null);

  async function connect() {
    setError(''); setBusy(true);
    try {
      const { login } = await getUser(token.trim());
      setUser(login);
      setToken(token.trim(), remember);
    } catch (e: any) {
      setError(e?.message || t('publish.error'));
    } finally {
      setBusy(false);
    }
  }

  async function publish() {
    setError(''); setBusy(true); setResult(null);
    try {
      const res = await publishSite(token.trim(), slugify(repo), site, setProgress);
      setResult(res);
    } catch (e: any) {
      setError(e?.message || t('publish.error'));
    } finally {
      setBusy(false); setProgress('');
    }
  }

  function signOut() { clearToken(); setUser(null); setTok(''); }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-slate-900 p-6 text-slate-200 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-1 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white"><Github size={20} /> {t('publish.title')}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={18} /></button>
        </div>
        <p className="mb-4 text-xs leading-relaxed text-slate-400">{t('publish.intro')}</p>

        {!user ? (
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-sm text-slate-300">{t('publish.tokenLabel')}</label>
              <input type="password" value={token} onChange={(e) => setTok(e.target.value)} placeholder="github_pat_…" className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100" />
              <p className="mt-1 text-xs text-slate-500">{t('publish.tokenHelp')}</p>
              <a href={TOKEN_CREATE_URL} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs text-brand hover:underline">
                {t('publish.createToken')} <ExternalLink size={12} />
              </a>
            </div>
            <label className="flex items-center gap-2 text-xs text-slate-400"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-blue-500" />{t('publish.remember')}</label>
            <button disabled={!token || busy} onClick={connect} className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-2.5 font-semibold text-white hover:opacity-90 disabled:opacity-50">
              {busy ? <Loader2 className="animate-spin" size={16} /> : null}{t('publish.connect')}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-slate-800 px-3 py-2 text-sm">
              <span>{t('publish.connected', { user })}</span>
              <button onClick={signOut} className="flex items-center gap-1 text-xs text-slate-400 hover:text-red-300"><LogOut size={13} /> {t('publish.forget')}</button>
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-300">{t('publish.repoLabel')}</label>
              <div className="flex items-center gap-1 text-sm text-slate-400">
                <span>{user}/</span>
                <input value={repo} onChange={(e) => setRepo(e.target.value)} className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100" />
              </div>
            </div>
            {result ? (
              <div className="rounded-lg border border-green-700 bg-green-900/30 p-3 text-sm">
                <p className="text-green-300">{t('publish.done')}</p>
                <a href={result.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 font-semibold text-brand hover:underline break-all">{result.url} <ExternalLink size={13} /></a>
                <p className="mt-2 text-xs text-slate-500">GitHub Pages can take a minute to go live after the first publish.</p>
              </div>
            ) : (
              <button disabled={busy || !repo} onClick={publish} className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-2.5 font-semibold text-white hover:opacity-90 disabled:opacity-50">
                {busy ? <><Loader2 className="animate-spin" size={16} /> {progress || t('publish.publishing')}</> : t('publish.publishNow')}
              </button>
            )}
          </div>
        )}

        {error && <p className="mt-3 rounded-lg bg-red-900/30 px-3 py-2 text-sm text-red-300">{error}</p>}
      </div>
    </div>
  );
}
