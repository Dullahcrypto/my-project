// Build step: download the hero video once and make small, fast versions of
// it that the site serves itself. If anything fails (no network, no ffmpeg),
// it logs a note and exits cleanly; the site then falls back to the original
// video URL, so a failure here can never break the build.
import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync, statSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const SOURCE =
  process.env.HERO_VIDEO_SOURCE ||
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260715_082433_69699cf8-444b-4484-93cc-053e57896dfd.mp4'
const OUT = join(import.meta.dirname, '..', 'public', 'video')

async function ffmpegPath() {
  try {
    const mod = await import('ffmpeg-static')
    if (mod.default && existsSync(mod.default)) return mod.default
  } catch {}
  return 'ffmpeg'
}

async function main() {
  mkdirSync(OUT, { recursive: true })
  let input = SOURCE
  if (/^https?:/.test(SOURCE)) {
    const res = await fetch(SOURCE, { signal: AbortSignal.timeout(60_000) })
    if (!res.ok) throw new Error(`download failed: HTTP ${res.status}`)
    input = join(tmpdir(), 'hero-source.mp4')
    writeFileSync(input, Buffer.from(await res.arrayBuffer()))
  }
  const kb = (f) => Math.round(statSync(f).size / 1024)
  console.log(`[video] source ${kb(input)} KB`)
  const ff = await ffmpegPath()
  const common = ['-y', '-loglevel', 'error', '-i', input, '-an', '-t', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'main']
  const jobs = [
    // Phones: 540p, low bitrate. Plenty for a darkened background.
    ['hero-mobile.mp4', ['-vf', 'scale=-2:540,fps=24', '-crf', '32', '-maxrate', '700k', '-bufsize', '1400k']],
    // Desktop: 1080p, still compact.
    ['hero-desktop.mp4', ['-vf', 'scale=-2:1080,fps=30', '-crf', '28', '-maxrate', '2500k', '-bufsize', '5000k']],
  ]
  for (const [name, args] of jobs) {
    await run(ff, [...common, ...args, join(OUT, name)], { timeout: 180_000 })
    console.log(`[video] ${name} ${kb(join(OUT, name))} KB`)
  }
  // A still frame shown instantly while the video loads.
  await run(ff, ['-y', '-loglevel', 'error', '-ss', '0.5', '-i', input, '-frames:v', '1', '-vf', 'scale=1280:-2', '-c:v', 'libwebp', '-quality', '55', join(OUT, 'hero-poster.webp')], { timeout: 60_000 })
  console.log(`[video] hero-poster.webp ${kb(join(OUT, 'hero-poster.webp'))} KB`)
  writeFileSync(join(OUT, 'ready.json'), JSON.stringify({ ok: true }))
}

main().catch((err) => {
  console.warn(`[video] skipped, the site will use the original video URL: ${err.message}`)
  process.exit(0)
})
