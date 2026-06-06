// ============================================================================
// Pagecraft data model. The whole site is a single JSON document (`Site`),
// persisted locally (IndexedDB) and committed to the user's repo as cms/site.json.
// ============================================================================

export type Locale = 'en' | 'fa';
export type Dir = 'ltr' | 'rtl';
export type RenderMode = 'edit' | 'view';

export interface Site {
  schemaVersion: 1;
  meta: SiteMeta;
  theme: Theme;
  pages: Page[];
  blog: Blog;
}

export interface SiteMeta {
  name: string;
  description: string;
  lang: string; // published-site language, e.g. "en" / "fa"
  dir: Dir; // published-site direction
  basePath: string; // "/" or "/repo-name/"
  customDomain?: string;
  favicon?: AssetRef;
  socialImage?: AssetRef;
}

// ---- Theme: design tokens that compile to CSS variables --------------------
export interface Theme {
  id: string;
  name: string;
  mode: 'light' | 'dark';
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    bg: string;
    surface: string;
    text: string;
    muted: string;
    border: string;
  };
  fonts: { heading: string; body: string; googleFonts?: string[] };
  radius: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

// ---- Pages & blocks --------------------------------------------------------
export interface Page {
  id: string;
  slug: string; // "" = home
  title: string;
  seo: Seo;
  showInNav: boolean;
  blocks: BlockInstance[];
}

export interface Seo {
  title?: string;
  description?: string;
  ogImage?: AssetRef;
  noindex?: boolean;
}

export type BlockType =
  | 'navbar'
  | 'hero'
  | 'features'
  | 'gallery'
  | 'testimonials'
  | 'pricing'
  | 'faq'
  | 'cta'
  | 'team'
  | 'richText'
  | 'contact'
  | 'blogList'
  | 'footer';

export interface BlockInstance<T extends BlockType = BlockType> {
  id: string;
  type: T;
  props: BlockPropsMap[T];
  visible?: boolean;
}

export interface BlockPropsMap {
  navbar: {
    logoText: string;
    logo?: AssetRef;
    links: NavLink[];
    sticky: boolean;
  };
  hero: {
    heading: string;
    subheading?: string;
    image?: AssetRef;
    align: 'left' | 'center';
    overlay: boolean;
    buttons: ButtonProps[];
  };
  features: {
    heading?: string;
    subheading?: string;
    columns: 2 | 3 | 4;
    items: FeatureItem[];
  };
  gallery: {
    heading?: string;
    layout: 'grid' | 'masonry' | 'carousel';
    images: AssetRef[];
  };
  testimonials: {
    heading?: string;
    items: Testimonial[];
  };
  pricing: {
    heading?: string;
    subheading?: string;
    tiers: PricingTier[];
  };
  faq: {
    heading?: string;
    items: { q: string; a: string }[];
  };
  cta: {
    heading: string;
    text?: string;
    button: ButtonProps;
  };
  team: {
    heading?: string;
    members: TeamMember[];
  };
  richText: {
    markdown: string;
    width: 'narrow' | 'wide';
  };
  contact: {
    heading?: string;
    text?: string;
    mode: 'mailto' | 'formspree';
    target: string; // email or formspree endpoint
    fields: ContactField[];
  };
  blogList: {
    heading?: string;
    pageSize: number;
    showExcerpt: boolean;
  };
  footer: {
    text?: string;
    columns: FooterColumn[];
    socials: SocialLink[];
    copyright: string;
  };
}

export interface NavLink {
  label: string;
  href: string;
}
export interface ButtonProps {
  label: string;
  href: string;
  variant: 'primary' | 'secondary' | 'ghost';
}
export interface FeatureItem {
  icon?: string; // lucide icon name
  title: string;
  text: string;
}
export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
  avatar?: AssetRef;
}
export interface PricingTier {
  name: string;
  price: string;
  period?: string;
  features: string[];
  button: ButtonProps;
  highlighted?: boolean;
}
export interface TeamMember {
  name: string;
  role: string;
  photo?: AssetRef;
  bio?: string;
}
export type ContactField = 'name' | 'email' | 'phone' | 'message';
export interface FooterColumn {
  title: string;
  links: NavLink[];
}
export interface SocialLink {
  network: string; // facebook | instagram | x | linkedin | youtube | github
  href: string;
}

// ---- Blog ------------------------------------------------------------------
export interface Blog {
  enabled: boolean;
  basePath: string; // "blog"
  title: string;
  posts: BlogPost[];
}
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  cover?: AssetRef;
  bodyMarkdown: string;
  tags: string[];
  author?: string;
  publishedAt: string; // ISO
  draft: boolean;
  seo: Seo;
}

// ---- Assets ----------------------------------------------------------------
// Images are stored as blobs in IndexedDB while editing; `src` is an object URL
// for preview. At publish/export they become real files under assets/images/.
export interface AssetRef {
  id: string;
  src: string; // object URL (editing) or relative path (published)
  alt?: string;
  width?: number;
  height?: number;
  mime?: string;
}
