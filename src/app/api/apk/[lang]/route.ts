import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * GET /api/apk/[lang]  (lang = fa | en)
 * Serves the built Android APK from the download/ folder.
 */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ lang: string }> },
) {
  const { lang } = await params
  if (lang !== 'fa' && lang !== 'en') {
    return NextResponse.json({ error: 'unknown language' }, { status: 400 })
  }

  const file = path.join(process.cwd(), 'download', `color-world-${lang}.apk`)
  try {
    const buf = await fs.readFile(file)
    const body = new Uint8Array(buf)
    return new NextResponse(body, {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.android.package-archive',
        'Content-Disposition': `attachment; filename="color-world-${lang}.apk"`,
        'Content-Length': String(buf.byteLength),
        'Cache-Control': 'no-store',
      },
    })
  } catch {
    return NextResponse.json({ error: 'APK not found — build it first' }, { status: 404 })
  }
}
