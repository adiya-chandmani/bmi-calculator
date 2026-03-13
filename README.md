# bmi-calculator

A fast, static-first microtool website built with Next.js App Router and TypeScript. The site includes a free BMI calculator, SEO-friendly educational content, and the standard pages needed for deployment.

## Features

- BMI calculator with metric and imperial units
- SEO-focused homepage content and FAQ schema
- `/`, `/about`, `/privacy`, `/terms`, `/contact`
- `robots.txt` and `sitemap.xml` generated from `NEXT_PUBLIC_SITE_URL`
- Accessible, mobile-friendly layout

## Local development

```bash
npm install
npm run dev
npm run build
```

## Environment

Create a `.env.local` file if needed:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

## AdSense placeholder

AdSense is intentionally **not** included yet. After the final domain is connected and approved, add AdSense scripts/placements carefully and update the privacy policy if needed.

## Deploy

Import the repo into Vercel and set `NEXT_PUBLIC_SITE_URL` to the final production domain.
