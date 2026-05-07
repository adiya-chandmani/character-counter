# Character Counter

A fast, SEO-friendly microtool built with Next.js App Router and TypeScript. It gives live counts for characters, characters without spaces, words, spaces, sentences, paragraphs, and reading time.

## Why this site

"character counter" is a durable, high-intent search term used by students, writers, marketers, and social media teams. This project targets that demand with a simple, accessible utility page.

## Features

- Live character count with and without spaces
- Word, sentence, paragraph, and reading-time estimates
- Static-first Next.js architecture with built-in SEO pages and metadata
- Accessible navigation and focus states
- `robots.txt` and `sitemap.xml` powered by `NEXT_PUBLIC_SITE_URL`

## Pages

- `/`
- `/about`
- `/privacy`
- `/terms`
- `/contact`

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm start
```

## Environment

Create a `.env.local` file if needed:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## AdSense placeholder

AdSense is intentionally not installed yet because the production domain is not ready. Once the site is live on its final domain and meets policy requirements, add an ad placement plan and verification checklist here.
