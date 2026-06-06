import type { Field } from '@/blocks/registry';

export type Path = (string | number)[];

export function getByPath(obj: any, path: Path): any {
  return path.reduce((o, k) => (o == null ? o : o[k]), obj);
}
export function setByPath(obj: any, path: Path, val: any): void {
  if (!path.length) return;
  const parent = path.slice(0, -1).reduce((o, k) => o[k], obj);
  parent[path[path.length - 1]] = val;
}

export function defaultForField(f: Field): any {
  switch (f.kind) {
    case 'text': case 'textarea': case 'markdown': return '';
    case 'boolean': return false;
    case 'number': return 0;
    case 'select': return f.options[0]?.value ?? '';
    case 'image': return undefined;
    case 'imageList': case 'list': return [];
    case 'group': return defaultObject(f.subFields);
  }
}
export function defaultObject(fields: Field[]): Record<string, any> {
  const o: Record<string, any> = {};
  for (const f of fields) o[f.key] = defaultForField(f);
  return o;
}
