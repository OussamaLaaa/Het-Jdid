# Het-Jdid

صفحة هبوط تفاعلية لشركة **طاقات متجددة** مبنية باستخدام Next.js وTypeScript وTailwind CSS.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion (animations)
- React Three Fiber + Drei (3D Hero)
- Prettier + Husky + lint-staged

## Run locally

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run typecheck
npm run format
npm run format:check
```

## Environment Variables

Create `.env.local` and add:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Deployment

- Push to GitHub
- Connect repository to Vercel
- Configure environment variables in Vercel project settings
