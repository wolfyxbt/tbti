/**
 * 渲染 assets/characters/{CODE}.svg → public/characters/{CODE}.png(1024×1024)
 * 用法:node scripts/render-characters.mjs [CODE ...](缺省渲染全部)
 */
import sharp from 'sharp'
import { readdir, mkdir } from 'node:fs/promises'
import path from 'node:path'

const SRC = new URL('../assets/characters/', import.meta.url).pathname
const OUT = new URL('../public/characters/', import.meta.url).pathname

await mkdir(OUT, { recursive: true })

const only = process.argv.slice(2).map((s) => s.toUpperCase())
const files = (await readdir(SRC)).filter((f) => f.endsWith('.svg'))

for (const f of files) {
  const code = path.basename(f, '.svg').toUpperCase()
  if (only.length && !only.includes(code)) continue
  await sharp(path.join(SRC, f), { density: 96 })
    .resize(1024, 1024, { fit: 'contain', background: '#ffffff' })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, `${code}.png`))
  console.log('rendered', code)
}
