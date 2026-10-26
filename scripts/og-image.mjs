// Gera public/og-image.png (1200x630) e os ícones PNG a partir do logo em src/components/logoPaths.ts.
// Uso: npm run og-image  (requer Google Chrome instalado)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  LOGO_BLADES,
  LOGO_ORANGE,
  LOGO_VIEWBOX,
  LOGO_WORD,
  X_BLADES,
  X_ORANGE,
  X_VIEWBOX,
} from '../src/components/logoPaths.ts'

const root = resolve(import.meta.dirname, '..')
const fonts = join(root, 'node_modules/@fontsource/montserrat/files')
const NAVY = '#0b1c66'
const ORANGE = '#ff6e00'

const CHROME = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p))
if (!CHROME) throw new Error('Google Chrome não encontrado. Defina CHROME_PATH.')

const fontFaces = [400, 600, 700]
  .map(
    (w) => `@font-face{font-family:Montserrat;font-weight:${w};src:url('${pathToFileURL(join(fonts, `montserrat-latin-${w}-normal.woff2`))}') format('woff2')}`,
  )
  .join('')

const page = (w, h, body, css = '') => `<!doctype html><html><head><meta charset="utf-8"><style>
${fontFaces}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;overflow:hidden}
body{font-family:Montserrat,sans-serif;-webkit-font-smoothing:antialiased}
${css}</style></head><body>${body}</body></html>`

const xMark = (blades = '#fff') =>
  `<svg viewBox="${X_VIEWBOX}"><path fill="${ORANGE}" d="${X_ORANGE}"/><path fill="${blades}" d="${X_BLADES}"/></svg>`

const ogHtml = page(
  1200,
  630,
  `<main>
    <svg class="line" viewBox="0 0 400 220" fill="none"><path d="M2 2 186 196c8 9 20 9 28 0L398 2" stroke="${ORANGE}" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
    <div class="ring"></div>
    <div class="mark">${xMark()}</div>
    <div class="content">
      <div class="logo">
        <svg viewBox="${LOGO_VIEWBOX}"><path fill="#fff" d="${LOGO_WORD}"/><path fill="#fff" d="${LOGO_BLADES}"/><path fill="${ORANGE}" d="${LOGO_ORANGE}"/></svg>
        <span>Conectando sua carga</span>
      </div>
      <p class="eyebrow">Armazenagem e transporte</p>
      <h1>Movimentamos o que<br><strong>move seu negócio.</strong></h1>
      <ul><li>Armazenagem</li><li>Transporte</li><li>Expedição</li><li>Cross-docking</li></ul>
    </div>
    <div class="bar"></div>
  </main>`,
  `main{position:relative;width:1200px;height:630px;overflow:hidden;color:#fff;
    background:radial-gradient(620px 460px at 82% 50%,rgba(46,76,200,.55),transparent 70%),linear-gradient(160deg,${NAVY},#071450)}
  .line{position:absolute;width:300px;top:-70px;left:560px;opacity:.9}
  .ring{position:absolute;width:470px;height:470px;right:-10px;top:80px;border-radius:50%;border:1.5px solid rgba(255,255,255,.12);
    background:radial-gradient(circle,rgba(255,255,255,.06),transparent 65%)}
  .ring::before{content:'';position:absolute;inset:14%;border-radius:50%;border:1.5px dashed rgba(255,110,0,.35)}
  .mark{position:absolute;width:260px;right:95px;top:178px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.35))}
  .mark svg{display:block;width:100%;height:auto}
  .content{position:absolute;left:80px;top:72px;width:640px}
  .logo{display:inline-flex;flex-direction:column;align-items:center}
  .logo svg{display:block;width:250px;height:auto}
  .logo span{margin-top:12px;font-size:13.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase}
  .eyebrow{display:flex;align-items:center;gap:14px;margin-top:70px;color:${ORANGE};font-size:18px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}
  .eyebrow::before{content:'';width:36px;height:2.5px;background:currentColor}
  h1{margin-top:18px;font-size:60px;line-height:1.08;font-weight:400;letter-spacing:-.03em}
  h1 strong{font-weight:700}
  ul{display:flex;gap:14px;margin-top:40px;list-style:none}
  li{padding:9px 18px;border-radius:999px;border:1.5px solid rgba(255,255,255,.28);font-size:17px;font-weight:600}
  .bar{position:absolute;left:0;right:0;bottom:0;height:10px;background:${ORANGE}}`,
)

const iconHtml = (size) =>
  page(
    size,
    size,
    `<div class="icon">${xMark()}</div>`,
    `.icon{width:${size}px;height:${size}px;display:grid;place-items:center;background:${NAVY}}
    .icon svg{width:62%;height:auto}`,
  )

const tmp = mkdtempSync(join(tmpdir(), 'galpex-og-'))
function render(name, html, w, h, out = join(root, 'public', name)) {
  const file = join(tmp, `${name}.html`)
  writeFileSync(file, html)
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--window-size=${w},${h}`,
    '--virtual-time-budget=3000',
    `--user-data-dir=${join(tmp, 'profile')}`,
    `--screenshot=${out}`,
    pathToFileURL(file).href,
  ], { stdio: 'ignore' })
  console.log(`✓ ${name}`)
}

try {
  // JPEG mantém a imagem abaixo de ~300 KB, limite para a prévia aparecer no WhatsApp.
  const ogPng = join(tmp, 'og-image.png')
  render('og-image.png', ogHtml, 1200, 630, ogPng)
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '88', ogPng, '--out', join(root, 'public/og-image.jpg')], { stdio: 'ignore' })
  console.log('✓ public/og-image.jpg')
  render('apple-touch-icon.png', iconHtml(180), 180, 180)
  render('icon-192.png', iconHtml(192), 192, 192)
  render('icon-512.png', iconHtml(512), 512, 512)
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
