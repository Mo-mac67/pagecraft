import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import type { Site } from '@/types/site';
import { generateSite } from './generateSite';

export async function exportZip(site: Site) {
  const files = generateSite(site);
  const zip = new JSZip();
  for (const f of files) {
    if (f.base64 != null) zip.file(f.path, f.base64, { base64: true });
    else zip.file(f.path, f.text ?? '');
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  const name = (site.meta.name || 'site').replace(/\s+/g, '-').toLowerCase();
  saveAs(blob, `${name}.zip`);
}
