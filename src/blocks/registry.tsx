import type { BlockInstance, BlockPropsMap, BlockType } from '@/types/site';
import { uid } from '@/lib/uid';
import { BLOCK_COMPONENTS } from './Blocks';
import {
  Layout, PanelTop, Grid3x3, Image, Quote, DollarSign, HelpCircle,
  Megaphone, Users, FileText, Mail, Newspaper, PanelBottom, type LucideIcon,
} from 'lucide-react';

// ---- properties-panel field schema ----------------------------------------
export type Field =
  | { kind: 'text'; key: string; label: string }
  | { kind: 'textarea'; key: string; label: string }
  | { kind: 'markdown'; key: string; label: string }
  | { kind: 'image'; key: string; label: string }
  | { kind: 'imageList'; key: string; label: string; addLabel: string }
  | { kind: 'boolean'; key: string; label: string }
  | { kind: 'number'; key: string; label: string }
  | { kind: 'select'; key: string; label: string; options: { value: string | number; label: string }[] }
  | { kind: 'group'; key: string; label: string; subFields: Field[] }
  | { kind: 'list'; key: string; label: string; addLabel: string; itemFields: Field[]; titleKey?: string };

export interface BlockDef<T extends BlockType = BlockType> {
  type: T;
  labelKey: string; // i18n: blocks.<type>
  icon: LucideIcon;
  component: (typeof BLOCK_COMPONENTS)[T];
  defaultProps: BlockPropsMap[T];
  fields: Field[];
}

const linkFields: Field[] = [
  { kind: 'text', key: 'label', label: 'Label' },
  { kind: 'text', key: 'href', label: 'Link (e.g. /about or https://…)' },
];
const buttonFields: Field[] = [
  ...linkFields,
  { kind: 'select', key: 'variant', label: 'Style', options: [
    { value: 'primary', label: 'Primary' }, { value: 'secondary', label: 'Secondary' }, { value: 'ghost', label: 'Ghost' },
  ] },
];

export const BLOCKS: { [K in BlockType]: BlockDef<K> } = {
  navbar: {
    type: 'navbar', labelKey: 'blocks.navbar', icon: PanelTop, component: BLOCK_COMPONENTS.navbar,
    defaultProps: { logoText: 'Brand', links: [{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' }], sticky: true },
    fields: [
      { kind: 'text', key: 'logoText', label: 'Logo text' },
      { kind: 'image', key: 'logo', label: 'Logo image' },
      { kind: 'boolean', key: 'sticky', label: 'Sticky on scroll' },
      { kind: 'list', key: 'links', label: 'Links', addLabel: 'Add link', titleKey: 'label', itemFields: linkFields },
    ],
  },
  hero: {
    type: 'hero', labelKey: 'blocks.hero', icon: Layout, component: BLOCK_COMPONENTS.hero,
    defaultProps: { heading: 'Build something great', subheading: 'A modern, fast website — no code required.', align: 'center', overlay: true, buttons: [{ label: 'Get started', href: '#', variant: 'primary' }, { label: 'Learn more', href: '#', variant: 'ghost' }] },
    fields: [
      { kind: 'text', key: 'heading', label: 'Heading' },
      { kind: 'textarea', key: 'subheading', label: 'Subheading' },
      { kind: 'image', key: 'image', label: 'Background image' },
      { kind: 'boolean', key: 'overlay', label: 'Dark overlay' },
      { kind: 'select', key: 'align', label: 'Alignment', options: [{ value: 'left', label: 'Left' }, { value: 'center', label: 'Center' }] },
      { kind: 'list', key: 'buttons', label: 'Buttons', addLabel: 'Add button', titleKey: 'label', itemFields: buttonFields },
    ],
  },
  features: {
    type: 'features', labelKey: 'blocks.features', icon: Grid3x3, component: BLOCK_COMPONENTS.features,
    defaultProps: { heading: 'Why choose us', subheading: '', columns: 3, items: [
      { icon: 'zap', title: 'Fast', text: 'Lightning-fast performance out of the box.' },
      { icon: 'shield', title: 'Secure', text: 'Built with security best practices.' },
      { icon: 'heart', title: 'Loved', text: 'A delightful experience for your visitors.' },
    ] },
    fields: [
      { kind: 'text', key: 'heading', label: 'Heading' },
      { kind: 'textarea', key: 'subheading', label: 'Subheading' },
      { kind: 'select', key: 'columns', label: 'Columns', options: [{ value: 2, label: '2' }, { value: 3, label: '3' }, { value: 4, label: '4' }] },
      { kind: 'list', key: 'items', label: 'Features', addLabel: 'Add feature', titleKey: 'title', itemFields: [
        { kind: 'text', key: 'icon', label: 'Icon (e.g. zap, shield, star)' },
        { kind: 'text', key: 'title', label: 'Title' },
        { kind: 'textarea', key: 'text', label: 'Text' },
      ] },
    ],
  },
  gallery: {
    type: 'gallery', labelKey: 'blocks.gallery', icon: Image, component: BLOCK_COMPONENTS.gallery,
    defaultProps: { heading: 'Gallery', layout: 'grid', images: [] },
    fields: [
      { kind: 'text', key: 'heading', label: 'Heading' },
      { kind: 'select', key: 'layout', label: 'Layout', options: [{ value: 'grid', label: 'Grid' }, { value: 'masonry', label: 'Masonry' }, { value: 'carousel', label: 'Carousel' }] },
      { kind: 'imageList', key: 'images', label: 'Images', addLabel: 'Add image' },
    ],
  },
  testimonials: {
    type: 'testimonials', labelKey: 'blocks.testimonials', icon: Quote, component: BLOCK_COMPONENTS.testimonials,
    defaultProps: { heading: 'What clients say', items: [
      { quote: 'Absolutely fantastic work, exceeded expectations.', author: 'Alex Doe', role: 'CEO, Acme' },
      { quote: 'Professional, fast, and a pleasure to work with.', author: 'Sam Lee', role: 'Founder' },
      { quote: 'The best decision we made this year.', author: 'Jordan Kim', role: 'Director' },
    ] },
    fields: [
      { kind: 'text', key: 'heading', label: 'Heading' },
      { kind: 'list', key: 'items', label: 'Testimonials', addLabel: 'Add testimonial', titleKey: 'author', itemFields: [
        { kind: 'textarea', key: 'quote', label: 'Quote' },
        { kind: 'text', key: 'author', label: 'Author' },
        { kind: 'text', key: 'role', label: 'Role' },
        { kind: 'image', key: 'avatar', label: 'Avatar' },
      ] },
    ],
  },
  pricing: {
    type: 'pricing', labelKey: 'blocks.pricing', icon: DollarSign, component: BLOCK_COMPONENTS.pricing,
    defaultProps: { heading: 'Pricing', subheading: 'Simple, transparent plans.', tiers: [
      { name: 'Starter', price: '$0', period: 'mo', features: ['1 site', 'Community support'], button: { label: 'Start free', href: '#', variant: 'secondary' } },
      { name: 'Pro', price: '$12', period: 'mo', features: ['Unlimited sites', 'Priority support', 'Custom domain'], button: { label: 'Go Pro', href: '#', variant: 'primary' }, highlighted: true },
      { name: 'Team', price: '$29', period: 'mo', features: ['Everything in Pro', 'Team seats'], button: { label: 'Contact us', href: '#', variant: 'secondary' } },
    ] },
    fields: [
      { kind: 'text', key: 'heading', label: 'Heading' },
      { kind: 'textarea', key: 'subheading', label: 'Subheading' },
      { kind: 'list', key: 'tiers', label: 'Tiers', addLabel: 'Add tier', titleKey: 'name', itemFields: [
        { kind: 'text', key: 'name', label: 'Name' },
        { kind: 'text', key: 'price', label: 'Price' },
        { kind: 'text', key: 'period', label: 'Period' },
        { kind: 'boolean', key: 'highlighted', label: 'Highlight' },
      ] },
    ],
  },
  faq: {
    type: 'faq', labelKey: 'blocks.faq', icon: HelpCircle, component: BLOCK_COMPONENTS.faq,
    defaultProps: { heading: 'Frequently asked questions', items: [
      { q: 'Is it really free?', a: 'Yes — host it free on GitHub Pages.' },
      { q: 'Do I need to code?', a: 'No. Everything is visual.' },
    ] },
    fields: [
      { kind: 'text', key: 'heading', label: 'Heading' },
      { kind: 'list', key: 'items', label: 'Questions', addLabel: 'Add question', titleKey: 'q', itemFields: [
        { kind: 'text', key: 'q', label: 'Question' },
        { kind: 'textarea', key: 'a', label: 'Answer' },
      ] },
    ],
  },
  cta: {
    type: 'cta', labelKey: 'blocks.cta', icon: Megaphone, component: BLOCK_COMPONENTS.cta,
    defaultProps: { heading: 'Ready to get started?', text: 'Join thousands building with us.', button: { label: 'Get started', href: '#', variant: 'primary' } },
    fields: [
      { kind: 'text', key: 'heading', label: 'Heading' },
      { kind: 'textarea', key: 'text', label: 'Text' },
      { kind: 'group', key: 'button', label: 'Button', subFields: buttonFields },
    ],
  },
  team: {
    type: 'team', labelKey: 'blocks.team', icon: Users, component: BLOCK_COMPONENTS.team,
    defaultProps: { heading: 'Our team', members: [
      { name: 'Jamie Rivera', role: 'Designer' }, { name: 'Taylor Chen', role: 'Engineer' },
      { name: 'Morgan Patel', role: 'Marketing' }, { name: 'Casey Park', role: 'Support' },
    ] },
    fields: [
      { kind: 'text', key: 'heading', label: 'Heading' },
      { kind: 'list', key: 'members', label: 'Members', addLabel: 'Add member', titleKey: 'name', itemFields: [
        { kind: 'text', key: 'name', label: 'Name' },
        { kind: 'text', key: 'role', label: 'Role' },
        { kind: 'image', key: 'photo', label: 'Photo' },
        { kind: 'textarea', key: 'bio', label: 'Bio' },
      ] },
    ],
  },
  richText: {
    type: 'richText', labelKey: 'blocks.richText', icon: FileText, component: BLOCK_COMPONENTS.richText,
    defaultProps: { markdown: '## About us\n\nWrite your story here. **Markdown** is supported.', width: 'narrow' },
    fields: [
      { kind: 'markdown', key: 'markdown', label: 'Content (Markdown)' },
      { kind: 'select', key: 'width', label: 'Width', options: [{ value: 'narrow', label: 'Narrow' }, { value: 'wide', label: 'Wide' }] },
    ],
  },
  contact: {
    type: 'contact', labelKey: 'blocks.contact', icon: Mail, component: BLOCK_COMPONENTS.contact,
    defaultProps: { heading: 'Contact us', text: 'We usually reply within a day.', mode: 'mailto', target: 'you@example.com', fields: ['name', 'email', 'message'] },
    fields: [
      { kind: 'text', key: 'heading', label: 'Heading' },
      { kind: 'textarea', key: 'text', label: 'Text' },
      { kind: 'select', key: 'mode', label: 'Mode', options: [{ value: 'mailto', label: 'Email (mailto)' }, { value: 'formspree', label: 'Formspree' }] },
      { kind: 'text', key: 'target', label: 'Email or Formspree URL' },
    ],
  },
  blogList: {
    type: 'blogList', labelKey: 'blocks.blogList', icon: Newspaper, component: BLOCK_COMPONENTS.blogList,
    defaultProps: { heading: 'From the blog', pageSize: 6, showExcerpt: true },
    fields: [
      { kind: 'text', key: 'heading', label: 'Heading' },
      { kind: 'number', key: 'pageSize', label: 'Number of posts' },
      { kind: 'boolean', key: 'showExcerpt', label: 'Show excerpt' },
    ],
  },
  footer: {
    type: 'footer', labelKey: 'blocks.footer', icon: PanelBottom, component: BLOCK_COMPONENTS.footer,
    defaultProps: { text: 'Building beautiful websites, the free way.', copyright: '© 2026 Brand. All rights reserved.', columns: [
      { title: 'Company', links: [{ label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' }] },
      { title: 'Resources', links: [{ label: 'Blog', href: '/blog' }] },
    ], socials: [{ network: 'instagram', href: '#' }, { network: 'x', href: '#' }] },
    fields: [
      { kind: 'textarea', key: 'text', label: 'About text' },
      { kind: 'text', key: 'copyright', label: 'Copyright' },
      { kind: 'list', key: 'columns', label: 'Link columns', addLabel: 'Add column', titleKey: 'title', itemFields: [
        { kind: 'text', key: 'title', label: 'Title' },
        { kind: 'list', key: 'links', label: 'Links', addLabel: 'Add link', titleKey: 'label', itemFields: linkFields },
      ] },
      { kind: 'list', key: 'socials', label: 'Social links', addLabel: 'Add social', titleKey: 'network', itemFields: [
        { kind: 'text', key: 'network', label: 'Network (instagram, x, …)' },
        { kind: 'text', key: 'href', label: 'URL' },
      ] },
    ],
  },
};

export const BLOCK_ORDER: BlockType[] = [
  'navbar', 'hero', 'features', 'gallery', 'testimonials', 'pricing', 'faq', 'cta', 'team', 'richText', 'contact', 'blogList', 'footer',
];

export function createBlock(type: BlockType): BlockInstance {
  return { id: uid('blk'), type, props: structuredClone(BLOCKS[type].defaultProps), visible: true };
}
