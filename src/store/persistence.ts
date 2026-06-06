import localforage from 'localforage';
import type { Site } from '@/types/site';
import { useEditor } from './siteStore';

const store = localforage.createInstance({ name: 'pagecraft', storeName: 'sites' });
const KEY = 'current-site';

export async function loadSavedSite(): Promise<Site | null> {
  try {
    return (await store.getItem<Site>(KEY)) ?? null;
  } catch {
    return null;
  }
}

let timer: ReturnType<typeof setTimeout> | null = null;

/** Subscribe to the store and autosave the site (debounced) to IndexedDB. */
export function initAutosave() {
  useEditor.subscribe((state) => {
    if (!state.site) return;
    if (timer) clearTimeout(timer);
    const snapshot = state.site;
    timer = setTimeout(() => {
      store.setItem(KEY, snapshot).then(() => useEditor.getState().markSaved());
    }, 600);
  });
}

export async function clearSavedSite() {
  await store.removeItem(KEY);
}
