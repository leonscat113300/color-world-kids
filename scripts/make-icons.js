// Regenerate every app icon + splash asset from the user-provided artwork:
//   upload/gyf-Photoroom.png  (1254x1254 rounded app-icon artwork, transparent corners)
//
// The artwork is shown AS ITSELF — no added flat blue background anywhere:
//   assets/icon-only.png        1024x1024 (capacitor-assets source, full-bleed artwork)
//   assets/icon-foreground.png  1024x1024 (adaptive foreground, artwork at ~86% on transparent)
//   assets/icon-background.png  1024x1024 (adaptive background, plain WHITE — not blue)
//   assets/splash.png           2732x2732 SOLID COLOR ONLY (no logo — launch splash)
//   public/logo.webp            app logo (favicon + splash page, transparent)
//   public/icons/icon-192.png / icon-512.png / icon-maskable-512.png
//
// Usage: node scripts/make-icons.js
import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const SRC = path.join(__dirname, '..', 'upload', 'gyf-Photoroom.png')
const ROOT = path.join(__dirname, '..')

const SKY = '#78C8F8' // launch-splash solid color only

async function main() {
  const meta = await sharp(SRC).metadata()
  console.log(`source: ${meta.width}x${meta.height} ${meta.format}`)

  // 1) capacitor-assets icon source — the artwork itself, full square (transparent corners kept)
  await sharp(SRC)
    .resize(1024, 1024, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(ROOT, 'assets', 'icon-only.png'))
  console.log('✓ assets/icon-only.png (artwork as-is, no blue fill)')

  // 2) adaptive foreground — artwork at ~86% so it fills the visible mask,
  //    transparent around; shows the artwork itself, not a blue square
  const fgLogo = await sharp(SRC)
    .resize(880, 880, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()
  await sharp({
    create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: fgLogo, gravity: 'center' }])
    .png()
    .toFile(path.join(ROOT, 'assets', 'icon-foreground.png'))
  console.log('✓ assets/icon-foreground.png (artwork at 86%, no blue pad)')

  // 3) adaptive background — plain WHITE behind the artwork (removed the blue)
  await sharp({
    create: { width: 1024, height: 1024, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } },
  })
    .png()
    .toFile(path.join(ROOT, 'assets', 'icon-background.png'))
  console.log('✓ assets/icon-background.png (white, blue removed)')

  // 4) splash — SOLID COLOR ONLY, no logo (the phone shows no logo at native launch)
  await sharp({
    create: { width: 2732, height: 2732, channels: 4, background: SKY },
  })
    .png()
    .toFile(path.join(ROOT, 'assets', 'splash.png'))
  console.log('✓ assets/splash.png (solid color, no logo)')

  // 5) favicon + splash page logo — artwork as-is (transparent background kept)
  await sharp(SRC)
    .resize(1024, 1024, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 92 })
    .toFile(path.join(ROOT, 'public', 'logo.webp'))
  console.log('✓ public/logo.webp')

  // 6) web / PWA icons — the artwork itself, no colored background
  for (const size of [192, 512]) {
    await sharp(SRC)
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(ROOT, 'public', 'icons', `icon-${size}.png`))
    console.log(`✓ public/icons/icon-${size}.png`)
  }

  // 7) maskable icon — artwork at 80% inside the maskable safe zone on WHITE
  const inner = await sharp(SRC)
    .resize(410, 410, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()
  await sharp({
    create: { width: 512, height: 512, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } },
  })
    .composite([{ input: inner, gravity: 'center' }])
    .png()
    .toFile(path.join(ROOT, 'public', 'icons', 'icon-maskable-512.png'))
  console.log('✓ public/icons/icon-maskable-512.png')

  console.log('all icon assets regenerated ✓')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
