# Penguin Beach Resort (Next.js + Tailwind)

Modern, responsive, premium one-page website for **Penguin Beach Resort** (Mandarmani, West Bengal, India).

## Tech

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Framer Motion animations
- Next/Image for optimized images (local SVG placeholders included)

## Getting started

1. Install Node.js (LTS recommended).
2. In this folder:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Booking request → Email notification (team)

The booking modal submits to `POST /api/booking`. The server then sends an **email to your team** (no customer redirect).

1. Copy `.env.example` to `.env.local`
2. Fill:
   - `SMTP_USER` (your Gmail address)
   - `SMTP_PASS` (your Gmail **App Password**)

If SMTP env vars are not set, the API will reject the request with an error so you can wire it correctly.

## Customize

- **Rooms / amenities / gallery data**: `src/lib/data.ts`
- **Section components**: `src/components/sections/*`
- **Colors / theme**: `tailwind.config.ts`
- **SEO metadata**: `src/app/layout.tsx`

