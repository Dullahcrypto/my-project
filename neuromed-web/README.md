# Neuromed Medical Clinic website (React version)

The Neuromed site rebuilt with React, TypeScript, Tailwind CSS and Lucide icons: a full-screen
video hero with "liquid glass" controls, then the clinic's services, epilepsy care, visit steps,
FAQ, WhatsApp booking form and contact details. The original static site is still in `../neuromed-site/`.

```
index.html, privacy.html, 404.html   Page shells (meta tags, fonts, structured data)
src/main.tsx                         Homepage
src/privacy.tsx, src/notfound.tsx    Privacy policy and "page not found"
src/components/                      Hero, Nav (with mobile menu), Sections, Footer, PageShell
src/data.ts                          Phone numbers, address, hours, WhatsApp number, video URL
src/index.css                        Tailwind, the .liquid-glass class, scroll reveals
public/img/                          Photos and icons (see ../neuromed-site/CREDITS.md)
vercel.json                          Vercel build settings and security headers
```

## Run it

```sh
cd neuromed-web
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in dist/
```

## Deploy on Vercel

1. At vercel.com choose **Add New → Project** and import this GitHub repository.
2. Set **Root Directory** to `neuromed-web`. Vercel detects Vite; leave the other settings.
3. Deploy. Every pull request then gets its own preview link.

## Change clinic details

Edit `src/data.ts`. The booking form sends a WhatsApp message to `CLINIC.whatsapp`.

## Background video

`npm run build` first runs `scripts/prepare-video.mjs`, which downloads the hero video and makes
small copies in `public/video/` (540p for phones, 1080p for desktop, plus a poster frame).
The page loads the video only after everything else, preferring those copies and falling back
to the original URL if they are missing. If the download fails, the build still succeeds.
