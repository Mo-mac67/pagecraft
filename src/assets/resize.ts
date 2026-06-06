import type { AssetRef } from '@/types/site';
import { uid } from '@/lib/uid';

/**
 * Read an image file, downscale it to a sane max size, and return an AssetRef
 * whose src is a data URL. Data URLs keep the editor simple and persist across
 * reloads; they are converted to real binary files at export/publish time.
 */
export function fileToAsset(file: File, maxDim = 1600, quality = 0.82): Promise<AssetRef> {
  return new Promise((resolve, reject) => {
    if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
      const r = new FileReader();
      r.onload = () => resolve({ id: uid('img'), src: String(r.result), mime: file.type, alt: '' });
      r.onerror = reject;
      r.readAsDataURL(file);
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const s = maxDim / Math.max(width, height);
        width = Math.round(width * s);
        height = Math.round(height * s);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);
      const mime = 'image/webp';
      const src = canvas.toDataURL(mime, quality);
      resolve({ id: uid('img'), src, mime, width, height, alt: '' });
    };
    img.onerror = (e) => { URL.revokeObjectURL(url); reject(e); };
    img.src = url;
  });
}
