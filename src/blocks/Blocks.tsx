import type { ReactNode } from 'react';
import type {
  AssetRef, BlockPropsMap, BlogPost, ButtonProps, RenderMode, Theme,
} from '@/types/site';
import { Icon } from './icons';
import { mdToHtml } from '@/render/markdown';

export interface BlockCtx {
  basePath: string;
  mode: RenderMode;
  posts: BlogPost[];
  blogBase: string;
}
type BP<T extends keyof BlockPropsMap> = { props: BlockPropsMap[T]; theme: Theme; ctx: BlockCtx };

// ---- helpers ---------------------------------------------------------------
export function resolveHref(href: string, basePath: string): string {
  if (!href) return '#';
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
  const base = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
  return base + (href.startsWith('/') ? href : '/' + href);
}

function Section({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`px-6 py-16 md:py-24 ${className}`}>{children}</section>;
}
function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl ${className}`}>{children}</div>;
}
function SectionHead({ heading, sub, center = true }: { heading?: string; sub?: string; center?: boolean }) {
  if (!heading && !sub) return null;
  return (
    <div className={`mb-12 ${center ? 'text-center mx-auto max-w-2xl' : ''}`}>
      {heading && <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-ink">{heading}</h2>}
      {sub && <p className="mt-4 text-lg text-muted leading-relaxed">{sub}</p>}
    </div>
  );
}
function Btn({ b, basePath }: { b: ButtonProps; basePath: string }) {
  const base = 'inline-flex items-center justify-center px-6 py-3 font-semibold rounded-theme transition';
  const styles: Record<ButtonProps['variant'], string> = {
    primary: 'bg-brand text-white hover:opacity-90',
    secondary: 'bg-surface text-ink border border-line hover:bg-canvas',
    ghost: 'text-brand hover:underline',
  };
  return <a href={resolveHref(b.href, basePath)} className={`${base} ${styles[b.variant]}`}>{b.label}</a>;
}
function Img({ asset, className, ratio }: { asset?: AssetRef; className?: string; ratio?: string }) {
  if (!asset?.src) {
    return <div className={`bg-gradient-to-br from-brand/25 to-accent/25 ${ratio || ''} ${className || ''}`} />;
  }
  return <img src={asset.src} alt={asset.alt || ''} loading="lazy" className={`object-cover ${ratio || ''} ${className || ''}`} />;
}

// ---- NAVBAR ----------------------------------------------------------------
function Navbar({ props, ctx }: BP<'navbar'>) {
  return (
    <header className={`${props.sticky ? 'sticky top-0 z-40' : ''} bg-canvas/90 backdrop-blur border-b border-line`}>
      <Container className="flex items-center justify-between px-6 py-4">
        <a href={resolveHref('/', ctx.basePath)} className="flex items-center gap-2 font-heading text-xl font-extrabold text-ink">
          {props.logo?.src && <img src={props.logo.src} alt="" className="h-8 w-8 object-contain" />}
          {props.logoText}
        </a>
        <nav className="hidden md:flex items-center gap-7">
          {props.links.map((l, i) => (
            <a key={i} href={resolveHref(l.href, ctx.basePath)} className="text-sm font-medium text-muted hover:text-ink transition">{l.label}</a>
          ))}
        </nav>
        <a href={resolveHref('#', ctx.basePath)} className="md:hidden text-ink" aria-label="Menu">☰</a>
      </Container>
    </header>
  );
}

// ---- HERO ------------------------------------------------------------------
function Hero({ props, ctx }: BP<'hero'>) {
  const center = props.align === 'center';
  return (
    <section className="relative px-6 py-24 md:py-36 overflow-hidden">
      {props.image?.src && <img src={props.image.src} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      {!props.image?.src && <div className="absolute inset-0 bg-gradient-to-br from-brand/15 via-canvas to-accent/15" />}
      {props.image?.src && props.overlay && <div className="absolute inset-0 bg-black/55" />}
      <Container className={`relative ${center ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'}`}>
        <h1 className={`font-heading text-4xl md:text-6xl font-extrabold leading-tight ${props.image?.src && props.overlay ? 'text-white' : 'text-ink'}`}>
          {props.heading}
        </h1>
        {props.subheading && (
          <p className={`mt-6 text-lg md:text-xl leading-relaxed ${props.image?.src && props.overlay ? 'text-white/90' : 'text-muted'}`}>
            {props.subheading}
          </p>
        )}
        {props.buttons.length > 0 && (
          <div className={`mt-9 flex flex-wrap gap-4 ${center ? 'justify-center' : ''}`}>
            {props.buttons.map((b, i) => <Btn key={i} b={b} basePath={ctx.basePath} />)}
          </div>
        )}
      </Container>
    </section>
  );
}

// ---- FEATURES --------------------------------------------------------------
function Features({ props }: BP<'features'>) {
  const cols = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[props.columns];
  return (
    <Section className="bg-canvas">
      <Container>
        <SectionHead heading={props.heading} sub={props.subheading} />
        <div className={`grid grid-cols-1 ${cols} gap-6`}>
          {props.items.map((it, i) => (
            <div key={i} className="rounded-theme border border-line bg-surface p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-theme bg-brand/10 text-brand">
                <Icon name={it.icon} className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-ink">{it.title}</h3>
              <p className="mt-2 text-muted leading-relaxed">{it.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ---- GALLERY ---------------------------------------------------------------
function Gallery({ props }: BP<'gallery'>) {
  return (
    <Section className="bg-surface">
      <Container>
        <SectionHead heading={props.heading} />
        <div className={props.layout === 'masonry' ? 'columns-2 md:columns-3 gap-4 [&>*]:mb-4' : 'grid grid-cols-2 md:grid-cols-3 gap-4'}>
          {props.images.map((img, i) => (
            <Img key={i} asset={img} className={`w-full rounded-theme ${props.layout === 'masonry' ? '' : 'aspect-[4/3]'}`} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ---- TESTIMONIALS ----------------------------------------------------------
function Testimonials({ props }: BP<'testimonials'>) {
  return (
    <Section className="bg-canvas">
      <Container>
        <SectionHead heading={props.heading} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {props.items.map((t, i) => (
            <figure key={i} className="rounded-theme border border-line bg-surface p-6">
              <blockquote className="text-ink leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <Img asset={t.avatar} className="h-10 w-10 rounded-full" />
                <div>
                  <div className="font-semibold text-ink">{t.author}</div>
                  {t.role && <div className="text-sm text-muted">{t.role}</div>}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ---- PRICING ---------------------------------------------------------------
function Pricing({ props, ctx }: BP<'pricing'>) {
  return (
    <Section className="bg-surface">
      <Container>
        <SectionHead heading={props.heading} sub={props.subheading} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {props.tiers.map((t, i) => (
            <div key={i} className={`flex flex-col rounded-theme border p-7 ${t.highlighted ? 'border-brand bg-canvas ring-2 ring-brand' : 'border-line bg-canvas'}`}>
              <h3 className="font-heading text-xl font-bold text-ink">{t.name}</h3>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-extrabold text-ink">{t.price}</span>
                {t.period && <span className="text-muted">/{t.period}</span>}
              </div>
              <ul className="mt-6 space-y-3 flex-1">
                {t.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-muted"><Icon name="check" className="mt-1 h-4 w-4 text-brand" />{f}</li>
                ))}
              </ul>
              <div className="mt-7"><Btn b={t.button} basePath={ctx.basePath} /></div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ---- FAQ -------------------------------------------------------------------
function Faq({ props }: BP<'faq'>) {
  return (
    <Section className="bg-canvas">
      <Container className="max-w-3xl">
        <SectionHead heading={props.heading} />
        <div className="divide-y divide-line rounded-theme border border-line bg-surface">
          {props.items.map((it, i) => (
            <details key={i} className="group p-5">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-ink list-none">
                {it.q}<span className="text-muted transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted leading-relaxed">{it.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ---- CTA -------------------------------------------------------------------
function Cta({ props, ctx }: BP<'cta'>) {
  return (
    <Section>
      <Container>
        <div className="rounded-theme bg-brand px-8 py-14 text-center text-white">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold">{props.heading}</h2>
          {props.text && <p className="mx-auto mt-4 max-w-xl text-white/90">{props.text}</p>}
          <div className="mt-8 flex justify-center">
            <a href={resolveHref(props.button.href, ctx.basePath)} className="inline-flex items-center rounded-theme bg-white px-7 py-3 font-semibold text-brand hover:opacity-90">{props.button.label}</a>
          </div>
        </div>
      </Container>
    </Section>
  );
}

// ---- TEAM ------------------------------------------------------------------
function Team({ props }: BP<'team'>) {
  return (
    <Section className="bg-surface">
      <Container>
        <SectionHead heading={props.heading} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {props.members.map((m, i) => (
            <div key={i} className="text-center">
              <Img asset={m.photo} className="mx-auto h-28 w-28 rounded-full" />
              <h3 className="mt-4 font-semibold text-ink">{m.name}</h3>
              <p className="text-sm text-brand">{m.role}</p>
              {m.bio && <p className="mt-2 text-sm text-muted">{m.bio}</p>}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ---- RICH TEXT -------------------------------------------------------------
function RichText({ props }: BP<'richText'>) {
  return (
    <Section className="bg-canvas">
      <Container className={props.width === 'narrow' ? 'max-w-2xl' : 'max-w-4xl'}>
        <div className="pc-prose text-ink leading-relaxed" dangerouslySetInnerHTML={{ __html: mdToHtml(props.markdown) }} />
      </Container>
    </Section>
  );
}

// ---- CONTACT ---------------------------------------------------------------
function Contact({ props }: BP<'contact'>) {
  const action = props.mode === 'formspree' ? props.target : `mailto:${props.target}`;
  return (
    <Section className="bg-surface">
      <Container className="max-w-2xl">
        <SectionHead heading={props.heading} sub={props.text} />
        <form action={action} method="POST" className="space-y-4">
          {props.fields.includes('name') && <input name="name" placeholder="Name" className="w-full rounded-theme border border-line bg-canvas px-4 py-3 text-ink" />}
          {props.fields.includes('email') && <input name="email" type="email" placeholder="Email" className="w-full rounded-theme border border-line bg-canvas px-4 py-3 text-ink" />}
          {props.fields.includes('phone') && <input name="phone" placeholder="Phone" className="w-full rounded-theme border border-line bg-canvas px-4 py-3 text-ink" />}
          {props.fields.includes('message') && <textarea name="message" rows={4} placeholder="Message" className="w-full rounded-theme border border-line bg-canvas px-4 py-3 text-ink" />}
          <button type="submit" className="rounded-theme bg-brand px-7 py-3 font-semibold text-white hover:opacity-90">Send</button>
        </form>
      </Container>
    </Section>
  );
}

// ---- BLOG LIST -------------------------------------------------------------
function BlogList({ props, ctx }: BP<'blogList'>) {
  const posts = ctx.posts.filter((p) => !p.draft).slice(0, props.pageSize);
  return (
    <Section className="bg-canvas">
      <Container>
        <SectionHead heading={props.heading} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <a key={p.id} href={resolveHref(`/${ctx.blogBase}/${p.slug}`, ctx.basePath)} className="group rounded-theme border border-line bg-surface overflow-hidden hover:border-brand transition">
              <Img asset={p.cover} className="w-full aspect-[16/9]" />
              <div className="p-5">
                <div className="text-xs text-muted">{new Date(p.publishedAt).toLocaleDateString()}</div>
                <h3 className="mt-1 font-heading text-lg font-bold text-ink group-hover:text-brand">{p.title}</h3>
                {props.showExcerpt && p.excerpt && <p className="mt-2 text-sm text-muted">{p.excerpt}</p>}
              </div>
            </a>
          ))}
          {posts.length === 0 && <p className="text-muted">No posts yet.</p>}
        </div>
      </Container>
    </Section>
  );
}

// ---- FOOTER ----------------------------------------------------------------
function Footer({ props, ctx }: BP<'footer'>) {
  return (
    <footer className="bg-secondary text-white/80">
      <Container className="px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {props.text && <div className="col-span-2 md:col-span-1 text-sm leading-relaxed">{props.text}</div>}
          {props.columns.map((col, i) => (
            <div key={i}>
              <h4 className="font-heading font-bold text-white">{col.title}</h4>
              <ul className="mt-3 space-y-2">
                {col.links.map((l, j) => (
                  <li key={j}><a href={resolveHref(l.href, ctx.basePath)} className="text-sm hover:text-white">{l.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm">
          <span>{props.copyright}</span>
          <div className="flex gap-4">
            {props.socials.map((s, i) => <a key={i} href={s.href} className="hover:text-white capitalize">{s.network}</a>)}
          </div>
        </div>
      </Container>
    </footer>
  );
}

// ---- registry of components ------------------------------------------------
export const BLOCK_COMPONENTS = {
  navbar: Navbar, hero: Hero, features: Features, gallery: Gallery,
  testimonials: Testimonials, pricing: Pricing, faq: Faq, cta: Cta,
  team: Team, richText: RichText, contact: Contact, blogList: BlogList, footer: Footer,
} as const;
