# استیک‌من نقاش — Stickman Painter

A fully-offline coloring game for kids (2000 drawings across 20 categories), built with
Next.js 16 + TypeScript + Tailwind + shadcn/ui, shipped as **two localized Android APKs**
via Capacitor.

## What's new in v2.0 / تازه‌های نسخه ۲.۰

- **دسته ۳ «دنیای پری‌ها» (Magic World) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (creatures, castles, wizard items,
  magical rides, magical nature) — every drawing is a **single shape** with **no
  duplicates** of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-magic.ts` (validated by `scripts/magic-check.ts`).
- A hard guard in `templates.ts` guarantees the category always holds exactly these
  100 drawings — no generated variant can sneak back in.
- New in-app **Download section** (web version, Settings page): Persian APK,
  English APK and the full source ZIP are served from `/api/apk/fa`, `/api/apk/en`
  and `/api/download`.
- versionCode 11 / versionName 2.0.

<p>
  <img src="public/icons/icon-512.png" width="120" alt="Stickman Painter icon" />
  <img src="public/candy-team-logo.webp" width="180" alt="Candy Team Game Studio logo" />
</p>

## Downloads / فایل‌های نصب

| File | Language | App name on phone | applicationId |
|---|---|---|---|
| [`download/color-world-fa.apk`](download/color-world-fa.apk) | فارسی | استیک‌من نقاش | `com.candyteam.colorworld` |
| [`download/color-world-en.apk`](download/color-world-en.apk) | English | Stickman Painter | `com.candyteam.colorworld.en` |

- Fully offline: all 20 categories / 2000 drawings, sounds and artwork storage live inside the APK.
- Single-language builds: the Persian APK is Persian-only and the English APK is English-only (no language chooser, no switcher, other-language voice packs stripped).
- The two builds have different `applicationId`s, so both can be installed side-by-side.
- At app start the **Candy Team Game Studio logo** intro plays on a **black background**, then the game splash follows.

## Build / ساخت

```bash
npm install            # or bun install
npm run build:apk:fa   # → download/color-world-fa.apk
npm run build:apk:en   # → download/color-world-en.apk
```

Requires JDK 21+ and the Android SDK (`ANDROID_HOME` or `android/local.properties`).
See [HOW-TO-BUILD-APK.md](HOW-TO-BUILD-APK.md) for the full guide.

### App icon / splash sources

- Launcher icon artwork (shown as itself, no added blue background): `upload/gyf-Photoroom.png` → regenerated everywhere via
  `node scripts/make-icons.js` + `bunx capacitor-assets generate --android`.
- Studio intro logo: `upload/candy-studio.webp` → `public/candy-team-logo.webp`.

## Web / hosted version

The normal web build is untouched:

```bash
npm run build && npm start   # Next.js standalone server + /api/artworks (SQLite)
```

Screens auto-detect whether the API exists (hosted) or not (APK) and store artworks
accordingly (IndexedDB on device).

## Project layout

- `src/components/color-world/` — all game screens (intro, splash, home, coloring, gallery, rewards, settings)
- `src/app/` — Next.js App Router entry + API routes (hosted mode)
- `scripts/` — APK build pipeline, icon/voice generators
- `android/` — Capacitor Android wrapper (Gradle 8.14, AGP 8.13, SDK 36)
- `public/voice/` — TTS voice lines used by the game

---

Candy Team Game Studio © 2025
