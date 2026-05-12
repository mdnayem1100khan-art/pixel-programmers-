# Beyond GPA

A cinematic, ultra-minimal Bengali educational awareness platform — Apple/Stripe/Linear-inspired design language with high-end glassmorphism, soft purple ambient lighting, and editorial Bengali typography.

**Live preview:** https://out-qlidpddd.devinapps.com

## Stack

- **Next.js 16** (App Router, Turbopack, static export)
- **React 19**
- **Tailwind CSS v4**
- **Framer Motion** for cinematic scroll & micro-interactions
- **Lucide React** for line-style icons
- **Noto Serif Bengali** + **Inter** via `next/font`

## Sections

1. Cinematic hero with drifting purple orb + film grain
2. Editorial intro story (split, line-by-line reveal)
3. Asymmetric problem-card grid (glassmorphism, modal detail view)
4. Emotional transition with pulsing ambient glow
5. Bento solution-preview grid (6 tools, modal previews)
6. Vision split-scroll (বর্তমান → ভবিষ্যৎ) with scroll-linked motion
7. Cinematic final CTA
8. Luxury minimal footer

## Run locally

```bash
cd beyond-gpa
npm install
npm run dev
# → open http://localhost:3000
```

## Build static site

```bash
npm run build      # outputs to ./out (static export)
```

## Lint / typecheck

```bash
npm run lint
npx tsc --noEmit
```

## Design tokens

- Background: pure white `#ffffff`
- Foreground: deep black `#0a0a0a`
- Accent: neon purple `#a855f7`
- Soft glow: `#c084fc`
- Ambient lavender wash: `#f5f0ff`

Animations honor `prefers-reduced-motion`.
