import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useEditor, type Device } from '@/store/siteStore';
import { PageRenderer } from '@/render/PageRenderer';
import { themeVars, googleFontsHref } from '@/render/generateTheme';

const DEVICE_WIDTH: Record<Device, number | '100%'> = { desktop: '100%', tablet: 834, mobile: 390 };

/** Gather all same-origin CSS (Tailwind + app) as text so it can be injected into the iframe. */
function collectCss(): string {
  let css = '';
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      for (const rule of Array.from(sheet.cssRules)) css += rule.cssText + '\n';
    } catch {
      /* cross-origin sheet (e.g. fonts) — skip */
    }
  }
  return css;
}

export function Canvas() {
  const site = useEditor((s) => s.site)!;
  const selectedPageId = useEditor((s) => s.selectedPageId);
  const selectedBlockId = useEditor((s) => s.selectedBlockId);
  const device = useEditor((s) => s.device);
  const selectBlock = useEditor((s) => s.selectBlock);

  const page = site.pages.find((p) => p.id === selectedPageId) ?? site.pages[0];

  const frameRef = useRef<HTMLIFrameElement>(null);
  const [body, setBody] = useState<HTMLElement | null>(null);
  const selectRef = useRef(selectBlock);
  selectRef.current = selectBlock;

  // one-time iframe setup: inject CSS, attach native click handler
  useEffect(() => {
    const doc = frameRef.current?.contentDocument;
    if (!doc) return;
    doc.head.innerHTML = `<meta charset="utf-8"><style id="pc-css">${collectCss()}</style><style id="pc-theme"></style><base target="_self">`;
    doc.body.innerHTML = '<div id="pc-mount"></div>';
    doc.body.style.margin = '0';
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('a,button,summary,input,textarea')) e.preventDefault();
      const el = t.closest('[data-block-id]') as HTMLElement | null;
      e.stopPropagation();
      selectRef.current(el ? el.getAttribute('data-block-id') : null);
    };
    doc.addEventListener('click', onClick, true);
    setBody(doc.getElementById('pc-mount'));
    return () => doc.removeEventListener('click', onClick, true);
  }, []);

  // refresh injected CSS when the (dev) stylesheets change is not tracked; refresh on page/theme change
  useEffect(() => {
    const doc = frameRef.current?.contentDocument;
    const el = doc?.getElementById('pc-css');
    if (el) el.textContent = collectCss();
  }, [site.theme, page?.id]);

  // theme variables + direction + fonts
  useEffect(() => {
    const doc = frameRef.current?.contentDocument;
    if (!doc) return;
    const themeEl = doc.getElementById('pc-theme');
    if (themeEl) themeEl.textContent = `:root{${themeVars(site.theme)}} body{margin:0;background:var(--pc-bg)}`;
    doc.documentElement.setAttribute('dir', site.meta.dir);
    const href = googleFontsHref(site.theme);
    let link = doc.getElementById('pc-fonts') as HTMLLinkElement | null;
    if (href) {
      if (!link) { link = doc.createElement('link'); link.id = 'pc-fonts'; link.rel = 'stylesheet'; doc.head.appendChild(link); }
      if (link.href !== href) link.href = href;
    } else if (link) link.remove();
  }, [site.theme, site.meta.dir]);

  const width = DEVICE_WIDTH[device];

  return (
    <div className="h-full overflow-auto bg-slate-800 p-6 pc-scroll">
      <div
        className="mx-auto bg-white shadow-2xl transition-all"
        style={{ width: width === '100%' ? '100%' : `${width}px`, maxWidth: '100%' }}
      >
        <iframe
          ref={frameRef}
          title="preview"
          style={{ width: '100%', height: 'calc(100vh - 110px)', border: 0, display: 'block' }}
        />
        {body &&
          createPortal(
            <PageRenderer site={site} page={page} mode="edit" selectedId={selectedBlockId} onSelect={selectBlock} />,
            body,
          )}
      </div>
    </div>
  );
}
