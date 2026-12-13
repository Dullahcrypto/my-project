# My Project: Neuromed Medical website (+ a Solana bot)

Read this first; it is enough context for most tasks. Don't scan the whole repo.

**This repository is PUBLIC.** Never commit keys, `.env` files, patient details or anything private.

## What is here
| Folder | What it is |
| --- | --- |
| `neuromed-web/` | **The live Neuromed site.** React 19 + TypeScript + Tailwind 4 + Vite. Video hero, services, epilepsy care, FAQ, WhatsApp booking. See its README. |
| `neuromed-site/` | Older plain-HTML version of the same site (kept for reference). |
| `neuromed-video/` | 35-second Remotion explainer video (9:16 and 16:9). |
| `sol-sniper-bot/` | Separate Solana Telegram bot. Unrelated to the website. |

Neuromed Medical is a neurology and neurodiagnostics clinic in Jabi, Abuja.

## Where things are (neuromed-web)
| Change | File |
| --- | --- |
| Phone numbers, address, hours, WhatsApp number, video URL | `src/data.ts` |
| Homepage sections | `src/main.tsx`, `src/components/` (Hero, Nav, Sections, Footer, PageShell) |
| Styles, `.liquid-glass`, scroll reveals | `src/index.css` |
| Meta tags, fonts, structured data | `index.html`, `privacy.html`, `404.html` |
| Security headers (CSP) and build settings | `vercel.json` (add any new image/video host to the CSP) |

## Commands
- `cd neuromed-web && npm install && npm run dev` (http://localhost:5173)
- `npm run build`: production files in `dist/`. Run it after every change; it must pass.

## Rules
- Headings use Red Hat Display, body text Red Hat Text. The Unvibe design rules apply: quiet and specific, with no generic "AI look".
- Moving brain drawings and the moving strip stay on (owner's choice, Dec 12, 2026).
- Booking goes through WhatsApp only. There is no server and no patient data is stored.
- Check every visual change in the browser with Playwright at phone (390px) and laptop (1440px) widths before you call it done.
- Keep changes small, one branch per change, and open a pull request so the owner sees a preview.

## Plugins in this project
Design: `impeccable`, `frontend-design`. Security: `security-guidance` (warns as you edit), `claude-security` (full audits).
Review: `code-review`. Video: `hyperframes`. Research: `last30days`. Planning: `claudex-loop` (needs the Codex CLI).
Browser: Playwright MCP (`.mcp.json`).
