# Pagecraft 🎨

**A free, open-source website builder.** Build multi-page websites and a blog visually —
then publish them to your own **GitHub Pages** for free. No subscriptions, no lock-in, no server.

> Like Wix/Squarespace, but free and self-hosted. Your content lives in *your* GitHub repo.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## ✨ Features

- 🧱 **Visual block editor** — drag-free, click-to-edit. 13 ready blocks: navbar, hero, features,
  gallery, testimonials, pricing, FAQ, CTA, team, rich text, contact, blog list, footer.
- 🎨 **Themes** — 7 modern presets, instant restyle via design tokens (colors, fonts, radius).
- 📄 **Multi-page + blog** — multiple pages with navigation, plus a Markdown blog with RSS.
- 📱 **Responsive preview** — desktop / tablet / mobile.
- 🌍 **Multilingual UI (i18n)** — English + Persian out of the box, with full **RTL** support.
- 🚀 **Publish to GitHub Pages** — one click commits a fully static site to your repo and enables Pages.
- 📦 **Export ZIP** — download a clean static site and host it anywhere (Netlify, Cloudflare, any host).
- 🖼️ **Images** — uploaded, auto-resized to WebP, and committed as real files.
- 🔒 **Private by design** — no backend. Your GitHub token never leaves your browser.
- 🧩 **10 starter templates** — Startup, Portfolio, Restaurant, Agency, Local services,
  Magazine, Event, Nonprofit, Product landing, and a fully RTL Persian template.

## 🚀 Quick start

### Use it
1. Open the builder (your deployed copy, or run locally — see below).
2. Pick a template.
3. Edit text, images, blocks and theme visually.
4. **Export ZIP** (host anywhere) **or Publish** to your GitHub Pages.

### Run / develop locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

### Deploy the builder to your own GitHub Pages
1. Fork this repo.
2. In **Settings → Pages**, set Source = **GitHub Actions**.
3. Push to `main` — the included workflow builds and deploys automatically.
   (The workflow sets the correct `base` path for project pages.)

## 🔑 Publishing a site (how it works)

Pagecraft has **no server**. To publish to GitHub Pages it uses a **fine-grained Personal Access Token**
that you paste into the Publish dialog. The token is stored only in your browser (session by default)
and is sent only to GitHub.

Create a token at **GitHub → Settings → Developer settings → Fine-grained tokens** with, for the target repo:
- **Contents:** Read and write
- **Pages:** Read and write
- **Administration:** Read and write (needed to enable Pages the first time)

Then in the Publish dialog: paste the token → connect → choose a repo name → **Publish**.
Your site goes live at `https://<you>.github.io/<repo>/` (allow a minute on first publish).

## 🛠️ Tech

React 18 · TypeScript · Vite · Tailwind CSS · Zustand · react-i18next · Octokit · JSZip · markdown-it.
The published site is generated **in the browser** (client-side SSG) into real per-page HTML, so it has
proper SEO, real URLs, and needs no JavaScript to view.

## 🤝 Contributing

PRs welcome! Add a block, a theme, a template, or a translation. See [CONTRIBUTING.md](CONTRIBUTING.md).

## 📄 License

[MIT](LICENSE) — free for personal and commercial use.

---

<div dir="rtl">

## درباره‌ی پیج‌کرافت (فارسی)

**یک سایت‌ساز متن‌باز و رایگان.** سایت چندصفحه‌ای + بلاگ را به‌صورت بصری بساز و رایگان روی
**GitHub Pages خودت** منتشر کن. بدون اشتراک، بدون سرور، بدون قفل.

- ویرایشگر بصری با ۱۳ بلوک آماده، ۷ تم مدرن، چندصفحه‌ای + بلاگ، پیش‌نمایش موبایل/تبلت/دسکتاپ.
- رابط **دوزبانه (انگلیسی/فارسی)** با پشتیبانی کامل **راست‌به‌چپ**.
- انتشار با یک کلیک روی GitHub Pages (با توکن fine-grained که فقط در مرورگر خودت می‌ماند) یا خروجی ZIP.
- ۱۰ قالب حرفه‌ای آماده، شامل یک قالب کاملاً فارسی/RTL.

### اجرای محلی
```bash
npm install
npm run dev
```

ساخته‌شده با ❤️ — متن‌باز و رایگان (MIT).

</div>
