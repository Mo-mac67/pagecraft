import type { Site } from '@/types/site';
import { block, page, site, samplePosts } from './build';
import { blankSite } from '@/store/defaults';

export interface TemplateDef {
  id: string;
  name: string;
  category: string;
  themeId: string;
  build: () => Site;
}

const nav = (brand: string, links = [['Home', '/'], ['About', '/about'], ['Blog', '/blog'], ['Contact', '/contact']]) =>
  block('navbar', { logoText: brand, sticky: true, links: links.map(([label, href]) => ({ label, href })) });

const footer = (brand: string, copyright = `© ${new Date().getFullYear()} ${brand}.`) =>
  block('footer', {
    text: `${brand} — built with Pagecraft.`, copyright,
    columns: [
      { title: 'Pages', links: [{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' }] },
      { title: 'More', links: [{ label: 'Blog', href: '/blog' }] },
    ],
    socials: [{ network: 'instagram', href: '#' }, { network: 'x', href: '#' }, { network: 'linkedin', href: '#' }],
  });

const aboutPage = (brand: string, body: string) =>
  page('about', 'About', [nav(brand), block('richText', { markdown: body, width: 'narrow' }), block('cta'), footer(brand)]);

const contactPage = (brand: string, email: string) =>
  page('contact', 'Contact', [nav(brand), block('contact', { heading: 'Get in touch', target: email }), footer(brand)]);

const blogPage = (brand: string) =>
  page('blog', 'Blog', [nav(brand), block('blogList', { heading: 'Latest posts' }), footer(brand)]);

export const TEMPLATES: TemplateDef[] = [
  {
    id: 'blank', name: 'Blank', category: 'Basic', themeId: 'aurora',
    build: () => blankSite(),
  },
  {
    id: 'startup', name: 'Startup / SaaS', category: 'Business', themeId: 'aurora',
    build: () => site({
      name: 'Nimbus', description: 'The all-in-one platform for modern teams.', themeId: 'aurora',
      pages: [
        page('', 'Home', [
          nav('Nimbus'),
          block('hero', { heading: 'Ship faster with Nimbus', subheading: 'The all-in-one platform that helps modern teams launch products in days, not months.', overlay: false, buttons: [{ label: 'Start free', href: '#', variant: 'primary' }, { label: 'Book a demo', href: '#contact', variant: 'ghost' }] }),
          block('features', { heading: 'Everything you need', columns: 3 }),
          block('pricing'),
          block('faq'),
          block('cta'),
          footer('Nimbus'),
        ]),
        aboutPage('Nimbus', '## About Nimbus\n\nWe build tools that help teams do their best work.'),
        blogPage('Nimbus'), contactPage('Nimbus', 'hello@nimbus.app'),
      ],
      blog: { posts: samplePosts('Nimbus Team') },
    }),
  },
  {
    id: 'portfolio', name: 'Portfolio', category: 'Personal', themeId: 'mono',
    build: () => site({
      name: 'Jordan Avery', description: 'Designer & developer portfolio.', themeId: 'mono',
      pages: [
        page('', 'Home', [
          nav('Jordan Avery', [['Work', '/'], ['About', '/about'], ['Contact', '/contact']]),
          block('hero', { heading: 'Jordan Avery', subheading: 'Designer & developer crafting clean, useful digital products.', align: 'left', overlay: false, buttons: [{ label: 'View work', href: '#', variant: 'primary' }] }),
          block('gallery', { heading: 'Selected work', layout: 'masonry' }),
          block('cta', { heading: "Let's work together", button: { label: 'Get in touch', href: '/contact', variant: 'primary' } }),
          footer('Jordan Avery'),
        ]),
        aboutPage('Jordan Avery', '## Hi, I am Jordan\n\nI design and build digital experiences. Over the last 8 years I have worked with startups and agencies.'),
        contactPage('Jordan Avery', 'me@jordan.dev'),
      ],
    }),
  },
  {
    id: 'restaurant', name: 'Restaurant / Café', category: 'Food', themeId: 'sunset',
    build: () => site({
      name: 'Olive & Ember', description: 'Wood-fired kitchen & wine bar.', themeId: 'sunset',
      pages: [
        page('', 'Home', [
          nav('Olive & Ember', [['Home', '/'], ['Menu', '/menu'], ['Contact', '/contact']]),
          block('hero', { heading: 'Olive & Ember', subheading: 'Wood-fired kitchen & natural wine, in the heart of the city.', buttons: [{ label: 'Book a table', href: '/contact', variant: 'primary' }, { label: 'See the menu', href: '/menu', variant: 'ghost' }] }),
          block('features', { heading: 'Tonight', columns: 3, items: [
            { icon: 'coffee', title: 'Brunch', text: 'Weekends 9–2, fresh and local.' },
            { icon: 'star', title: 'Tasting menu', text: 'Five courses, changing weekly.' },
            { icon: 'heart', title: 'Wine bar', text: 'Natural wines by the glass.' },
          ] }),
          block('gallery', { heading: 'From the kitchen', layout: 'grid' }),
          footer('Olive & Ember'),
        ]),
        page('menu', 'Menu', [nav('Olive & Ember', [['Home', '/'], ['Menu', '/menu'], ['Contact', '/contact']]), block('richText', { markdown: '## Menu\n\n**Starters**\n\n- Charred bread, olive oil — 7\n- Burrata, peach — 14\n\n**Mains**\n\n- Wood-fired pizza — 18\n- Roast chicken — 24', width: 'narrow' }), footer('Olive & Ember')]),
        contactPage('Olive & Ember', 'hello@oliveember.com'),
      ],
    }),
  },
  {
    id: 'agency', name: 'Agency / Studio', category: 'Business', themeId: 'midnight',
    build: () => site({
      name: 'Northwind', description: 'A creative studio for ambitious brands.', themeId: 'midnight',
      pages: [
        page('', 'Home', [
          nav('Northwind'),
          block('hero', { heading: 'We build brands that move', subheading: 'Strategy, design and engineering for ambitious companies.', align: 'left', overlay: false, buttons: [{ label: 'See our work', href: '#', variant: 'primary' }] }),
          block('features', { heading: 'What we do', columns: 3, items: [
            { icon: 'palette', title: 'Brand & design', text: 'Identity systems that stand out.' },
            { icon: 'code', title: 'Web & product', text: 'Fast, modern, accessible builds.' },
            { icon: 'chart', title: 'Growth', text: 'Strategy that drives results.' },
          ] }),
          block('gallery', { heading: 'Case studies', layout: 'grid' }),
          block('team'),
          block('cta'),
          footer('Northwind'),
        ]),
        aboutPage('Northwind', '## About Northwind\n\nWe are a small senior team that partners with founders to build brands and products.'),
        blogPage('Northwind'), contactPage('Northwind', 'studio@northwind.co'),
      ],
      blog: { posts: samplePosts('Northwind') },
    }),
  },
  {
    id: 'services', name: 'Local services', category: 'Business', themeId: 'forest',
    build: () => site({
      name: 'GreenLeaf', description: 'Trusted local services.', themeId: 'forest',
      pages: [
        page('', 'Home', [
          nav('GreenLeaf'),
          block('hero', { heading: 'Reliable services, done right', subheading: 'Family-owned and trusted by your neighbours for over 15 years.', buttons: [{ label: 'Free quote', href: '/contact', variant: 'primary' }, { label: 'Our services', href: '#', variant: 'ghost' }] }),
          block('features', { heading: 'Our services', columns: 4, items: [
            { icon: 'wrench', title: 'Repairs', text: 'Fast, dependable repairs.' },
            { icon: 'leaf', title: 'Maintenance', text: 'Keep things running smoothly.' },
            { icon: 'shield', title: 'Guaranteed', text: 'Workmanship guarantee.' },
            { icon: 'clock', title: 'On time', text: 'We respect your schedule.' },
          ] }),
          block('testimonials'),
          block('cta', { heading: 'Get a free estimate today', button: { label: 'Contact us', href: '/contact', variant: 'primary' } }),
          footer('GreenLeaf'),
        ]),
        aboutPage('GreenLeaf', '## About GreenLeaf\n\nA family business built on trust, quality and fair pricing.'),
        contactPage('GreenLeaf', 'info@greenleaf.com'),
      ],
    }),
  },
  {
    id: 'magazine', name: 'Blog / Magazine', category: 'Content', themeId: 'aurora',
    build: () => site({
      name: 'The Dispatch', description: 'Stories, ideas and interviews.', themeId: 'aurora',
      pages: [
        page('', 'Home', [
          nav('The Dispatch', [['Home', '/'], ['Blog', '/blog'], ['About', '/about']]),
          block('hero', { heading: 'The Dispatch', subheading: 'Stories, ideas and interviews from the edges of culture and tech.', overlay: false, buttons: [{ label: 'Read the blog', href: '/blog', variant: 'primary' }] }),
          block('blogList', { heading: 'Latest stories', pageSize: 6 }),
          footer('The Dispatch'),
        ]),
        blogPage('The Dispatch'),
        aboutPage('The Dispatch', '## About\n\nAn independent publication covering the things we find interesting.'),
      ],
      blog: { posts: samplePosts('Editors') },
    }),
  },
  {
    id: 'event', name: 'Event / Conference', category: 'Event', themeId: 'royal',
    build: () => site({
      name: 'StackConf', description: 'The conference for builders.', themeId: 'royal',
      pages: [
        page('', 'Home', [
          nav('StackConf', [['Home', '/'], ['Speakers', '/'], ['Tickets', '#tickets'], ['Contact', '/contact']]),
          block('hero', { heading: 'StackConf 2026', subheading: 'Two days, 40 speakers, one unforgettable community. May 12–13, online & in person.', buttons: [{ label: 'Get tickets', href: '#tickets', variant: 'primary' }] }),
          block('features', { heading: 'Why attend', columns: 3, items: [
            { icon: 'users', title: 'Network', text: 'Meet 2000+ builders.' },
            { icon: 'star', title: 'Learn', text: 'Talks from top engineers.' },
            { icon: 'gift', title: 'Swag', text: 'Goodies for every attendee.' },
          ] }),
          block('team', { heading: 'Featured speakers' }),
          block('pricing', { heading: 'Tickets' }),
          footer('StackConf'),
        ]),
        contactPage('StackConf', 'hi@stackconf.dev'),
      ],
    }),
  },
  {
    id: 'nonprofit', name: 'Nonprofit', category: 'Community', themeId: 'forest',
    build: () => site({
      name: 'BrightFuture', description: 'Building brighter futures together.', themeId: 'forest',
      pages: [
        page('', 'Home', [
          nav('BrightFuture', [['Home', '/'], ['Mission', '/about'], ['Donate', '#donate'], ['Contact', '/contact']]),
          block('hero', { heading: 'Building brighter futures', subheading: 'We support communities with education, food and shelter programs.', buttons: [{ label: 'Donate', href: '#donate', variant: 'primary' }, { label: 'Volunteer', href: '/contact', variant: 'ghost' }] }),
          block('richText', { markdown: '## Our mission\n\nEvery child deserves a chance. We work with local partners to deliver real impact where it matters most.', width: 'narrow' }),
          block('features', { heading: 'Our programs', columns: 3, items: [
            { icon: 'heart', title: 'Education', text: 'Schools and scholarships.' },
            { icon: 'gift', title: 'Food', text: 'Meals for families in need.' },
            { icon: 'users', title: 'Community', text: 'Local support networks.' },
          ] }),
          block('team', { heading: 'Our people' }),
          block('cta', { heading: 'Make a difference today', button: { label: 'Donate now', href: '#donate', variant: 'primary' } }),
          footer('BrightFuture'),
        ]),
        aboutPage('BrightFuture', '## Our story\n\nFounded in 2015, we have helped over 10,000 families.'),
        contactPage('BrightFuture', 'hello@brightfuture.org'),
      ],
    }),
  },
  {
    id: 'product', name: 'Product landing', category: 'Business', themeId: 'midnight',
    build: () => site({
      name: 'Lumio', description: 'The smart desk lamp.', themeId: 'midnight',
      pages: [
        page('', 'Home', [
          nav('Lumio', [['Home', '/'], ['Features', '#'], ['Buy', '#buy'], ['Contact', '/contact']]),
          block('hero', { heading: 'Lumio — light, reimagined', subheading: 'A smart desk lamp that adapts to you. Tunable white, app control, and a battery that lasts all day.', buttons: [{ label: 'Buy now — $129', href: '#buy', variant: 'primary' }] }),
          block('features', { heading: 'Designed to delight', columns: 3, items: [
            { icon: 'zap', title: 'All-day battery', text: 'Up to 20 hours on a charge.' },
            { icon: 'smartphone', title: 'App control', text: 'Scenes, schedules, scenes.' },
            { icon: 'sparkles', title: 'Tunable light', text: 'Warm to cool, dimmable.' },
          ] }),
          block('gallery', { heading: 'In the wild', layout: 'grid' }),
          block('pricing', { heading: 'Choose your Lumio' }),
          block('faq'),
          footer('Lumio'),
        ]),
        contactPage('Lumio', 'support@lumio.io'),
      ],
    }),
  },
  {
    id: 'persian', name: 'کسب‌وکار (فارسی / RTL)', category: 'RTL', themeId: 'vazir',
    build: () => site({
      name: 'پایا', description: 'خدمات حرفه‌ای برای کسب‌وکار شما.', themeId: 'vazir', dir: 'rtl', lang: 'fa',
      pages: [
        page('', 'خانه', [
          block('navbar', { logoText: 'پایا', sticky: true, links: [{ label: 'خانه', href: '/' }, { label: 'درباره ما', href: '/about' }, { label: 'وبلاگ', href: '/blog' }, { label: 'تماس', href: '/contact' }] }),
          block('hero', { heading: 'راه‌حل‌های حرفه‌ای برای رشد شما', subheading: 'ما به کسب‌وکارها کمک می‌کنیم سریع‌تر و هوشمندانه‌تر رشد کنند.', buttons: [{ label: 'شروع کنید', href: '/contact', variant: 'primary' }, { label: 'بیشتر بدانید', href: '#', variant: 'ghost' }] }),
          block('features', { heading: 'چرا ما؟', columns: 3, items: [
            { icon: 'zap', title: 'سریع', text: 'عملکرد فوق‌العاده سریع.' },
            { icon: 'shield', title: 'مطمئن', text: 'ساخته‌شده با بهترین استانداردها.' },
            { icon: 'heart', title: 'محبوب', text: 'تجربه‌ای دلپذیر برای مشتریان شما.' },
          ] }),
          block('testimonials', { heading: 'نظر مشتریان', items: [
            { quote: 'کیفیت کارشان فوق‌العاده بود و انتظارات ما را فراتر برد.', author: 'علی رضایی', role: 'مدیرعامل' },
            { quote: 'حرفه‌ای، سریع و قابل اعتماد.', author: 'سارا محمدی', role: 'بنیان‌گذار' },
            { quote: 'بهترین تصمیمی که امسال گرفتیم.', author: 'رضا کریمی', role: 'مدیر' },
          ] }),
          block('cta', { heading: 'همین امروز شروع کنید', text: 'به جمع مشتریان ما بپیوندید.', button: { label: 'تماس با ما', href: '/contact', variant: 'primary' } }),
          block('footer', { text: 'پایا — ساخته‌شده با پیج‌کرافت.', copyright: '© ۱۴۰۵ پایا. تمام حقوق محفوظ است.', columns: [{ title: 'صفحه‌ها', links: [{ label: 'خانه', href: '/' }, { label: 'درباره ما', href: '/about' }, { label: 'تماس', href: '/contact' }] }], socials: [{ network: 'instagram', href: '#' }, { network: 'linkedin', href: '#' }] }),
        ]),
        page('about', 'درباره ما', [
          block('navbar', { logoText: 'پایا', links: [{ label: 'خانه', href: '/' }, { label: 'درباره ما', href: '/about' }, { label: 'تماس', href: '/contact' }] }),
          block('richText', { markdown: '## درباره پایا\n\nما تیمی باتجربه هستیم که به رشد کسب‌وکار شما کمک می‌کنیم.', width: 'narrow' }),
          block('footer', { copyright: '© ۱۴۰۵ پایا.', columns: [], socials: [] }),
        ]),
        page('blog', 'وبلاگ', [
          block('navbar', { logoText: 'پایا', links: [{ label: 'خانه', href: '/' }, { label: 'وبلاگ', href: '/blog' }] }),
          block('blogList', { heading: 'آخرین مطالب' }),
          block('footer', { copyright: '© ۱۴۰۵ پایا.', columns: [], socials: [] }),
        ]),
        page('contact', 'تماس', [
          block('navbar', { logoText: 'پایا', links: [{ label: 'خانه', href: '/' }, { label: 'تماس', href: '/contact' }] }),
          block('contact', { heading: 'با ما در تماس باشید', text: 'معمولاً ظرف یک روز پاسخ می‌دهیم.', target: 'info@paya.ir', fields: ['name', 'email', 'message'] }),
          block('footer', { copyright: '© ۱۴۰۵ پایا.', columns: [], socials: [] }),
        ]),
      ],
      blog: {
        posts: [
          { id: 'p1', slug: 'khosh-amadid', title: 'به سایت جدید ما خوش آمدید', excerpt: 'تازه راه‌اندازی کردیم؛ این تازه‌هاست.', bodyMarkdown: '# خوش آمدید\n\nاین اولین مطلب وبلاگ ماست.', tags: ['اخبار'], author: 'تیم پایا', publishedAt: new Date().toISOString(), draft: false, seo: {} },
        ],
      },
    }),
  },
];

export function buildTemplate(id: string): Site {
  return (TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0]).build();
}
