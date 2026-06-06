import type { Page, RenderMode, Site } from '@/types/site';
import { BLOCKS } from '@/blocks/registry';
import type { BlockCtx } from '@/blocks/Blocks';

interface Props {
  site: Site;
  page: Page;
  mode: RenderMode;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

/** Renders one page's blocks. Used by the editor canvas AND the static export. */
export function PageRenderer({ site, page, mode, selectedId, onSelect }: Props) {
  const ctx: BlockCtx = {
    basePath: site.meta.basePath,
    mode,
    posts: site.blog.posts,
    blogBase: site.blog.basePath,
  };
  return (
    <div className="bg-canvas font-body text-ink min-h-full" style={{ direction: site.meta.dir }}>
      {page.blocks.map((block) => {
        if (block.visible === false && mode === 'view') return null;
        const def = BLOCKS[block.type];
        const Cmp = def.component as (p: { props: unknown; theme: typeof site.theme; ctx: BlockCtx }) => JSX.Element;
        const node = <Cmp props={block.props as never} theme={site.theme} ctx={ctx} />;
        if (mode === 'view') return <div key={block.id}>{node}</div>;
        // edit mode: wrap with selection affordance
        const selected = selectedId === block.id;
        return (
          <div
            key={block.id}
            data-block-id={block.id}
            onClick={(e) => { e.stopPropagation(); onSelect?.(block.id); }}
            className={`relative cursor-pointer transition ${block.visible === false ? 'opacity-40' : ''} ${selected ? 'outline outline-2 -outline-offset-2 outline-blue-500' : 'hover:outline hover:outline-2 hover:-outline-offset-2 hover:outline-blue-400/50'}`}
          >
            {selected && (
              <span className="absolute left-0 top-0 z-10 rounded-br bg-blue-500 px-2 py-0.5 text-xs font-semibold text-white">
                {block.type}
              </span>
            )}
            {node}
          </div>
        );
      })}
    </div>
  );
}
