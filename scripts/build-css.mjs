import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const build = spawnSync(
  'pnpm',
  ['exec', 'tailwindcss', '-i', './src/styles.css', '-o', './dist/styles.css'],
  { cwd: root, stdio: 'inherit', shell: true },
)

if (build.status !== 0) {
  process.exit(build.status ?? 1)
}

mkdirSync(join(root, 'dist', 'fonts'), { recursive: true })

for (const file of ['manrope-latin.woff2', 'sora-latin.woff2']) {
  copyFileSync(join(root, 'src', 'assets', 'fonts', file), join(root, 'dist', 'fonts', file))
}

const cssPath = join(root, 'dist', 'styles.css')
const css = readFileSync(cssPath, 'utf8')
  .replace(/url\((['"]?)[^)'"]*manrope-latin\.woff2\1\)/g, 'url(./fonts/manrope-latin.woff2)')
  .replace(/url\((['"]?)[^)'"]*sora-latin\.woff2\1\)/g, 'url(./fonts/sora-latin.woff2)')

writeFileSync(cssPath, css)
