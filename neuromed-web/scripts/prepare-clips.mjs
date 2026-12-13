// Build step: download the short procedure clips (free Mixkit licence) and
// make tiny copies the site serves itself: 480p, 6 seconds, no sound, plus a
// still poster. A clip that fails is skipped; the site then streams the small
// original from Mixkit instead, so this can never break the build.
import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync, statSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const root = join(import.meta.dirname, '..')
const OUT = join(root, 'public', 'video', 'clips')
const clips = JSON.parse(readFileSync(join(root, 'src', 'clips.json'), 'utf8'))

async function ffmpegPath() {
  try {
    const mod = await import('ffmpeg-static')
    if (mod.default && existsSync(mod.default)) return mod.default
  } catch {}
  return 'ffmpeg'
}

const kb = (f) => Math.round(statSync(f).size / 1024)

async function one(ff, c) {
  const out = join(OUT, `${c.slug}.mp4`)
  if (existsSync(out)) return console.log(`[clips] ${c.slug} already made`)
  const url = `https://assets.mixkit.co/videos/${c.mixkit}/${c.mixkit}-720.mp4`
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const src = join(tmpdir(), `clip-${c.slug}.mp4`)
  writeFileSync(src, Buffer.from(await res.arrayBuffer()))
  await run(ff, ['-y', '-loglevel', 'error', '-i', src, '-an', '-t', '6', '-vf', 'scale=-2:480,fps=24', '-pix_fmt', 'yuv420p',
    '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'main', '-crf', '30', '-maxrate', '600k', '-bufsize', '1200k',
    '-movflags', '+faststart', out], { timeout: 120_000 })
  await run(ff, ['-y', '-loglevel', 'error', '-ss', '0.5', '-i', src, '-frames:v', '1', '-vf', 'scale=640:-2',
    '-c:v', 'libwebp', '-quality', '50', join(OUT, `${c.slug}.webp`)], { timeout: 60_000 })
  console.log(`[clips] ${c.slug} ${kb(out)} KB, poster ${kb(join(OUT, `${c.slug}.webp`))} KB`)
}

mkdirSync(OUT, { recursive: true })
const ff = await ffmpegPath()
for (const c of clips) {
  try { await one(ff, c) } catch (err) { console.warn(`[clips] ${c.slug} skipped: ${err.message}`) }
}

// Service photos (free Unsplash licence): save 600px and 1000px WebP copies.
const IMG = join(root, 'public', 'img', 'svc')
mkdirSync(IMG, { recursive: true })
const photos = JSON.parse(readFileSync(join(root, 'src', 'photos.json'), 'utf8'))
for (const id of photos) {
  try {
    if (existsSync(join(IMG, `${id}-1000.webp`))) continue
    const res = await fetch(`https://images.unsplash.com/${id}?fm=jpg&fit=crop&w=1400&q=85`, { signal: AbortSignal.timeout(60_000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const src = join(tmpdir(), `${id}.jpg`)
    writeFileSync(src, Buffer.from(await res.arrayBuffer()))
    for (const w of [600, 1000]) {
      await run(ff, ['-y', '-loglevel', 'error', '-i', src, '-vf', `scale=${w}:-2`, '-c:v', 'libwebp', '-quality', '62', join(IMG, `${id}-${w}.webp`)], { timeout: 60_000 })
    }
    console.log(`[photos] ${id} ${kb(join(IMG, `${id}-600.webp`))} KB / ${kb(join(IMG, `${id}-1000.webp`))} KB`)
  } catch (err) {
    console.warn(`[photos] ${id} skipped, the site will load it from Unsplash: ${err.message}`)
  }
}
