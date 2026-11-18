import { createHash, randomBytes } from 'node:crypto'
import { getStore } from '@netlify/blobs'
import { authorized, json, sameOrigin } from '../lib/editor-session.mjs'

const MAX_MEDIA_BYTES = 8_000_000
const FILE_RE = /^ph-\d{14}-[a-f0-9]{24}\.(webp|jpg|png|gif)$/
const EXT_MIME = {
  webp: 'image/webp',
  jpg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
}

export function detectImageFormat(buf) {
  if (!buf || buf.length < 12) return null
  if (
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
    buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50
  ) {
    return { ext: 'webp', mime: 'image/webp' }
  }
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' }
  }
  if (
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
    buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' }
  }
  if (
    buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38 &&
    (buf[4] === 0x37 || buf[4] === 0x39) && buf[5] === 0x61
  ) {
    return { ext: 'gif', mime: 'image/gif' }
  }
  return null
}

function extractFilename(url) {
  const fromQuery = url.searchParams.get('file')
  if (fromQuery) return fromQuery
  const clean = url.pathname.replace(/\/+$/, '')
  const prefixes = ['/api/media/', '/.netlify/functions/media/']
  for (const prefix of prefixes) {
    if (clean.startsWith(prefix)) return decodeURIComponent(clean.slice(prefix.length))
  }
  return ''
}

function stampNow() {
  const iso = new Date().toISOString().replace(/[-:TZ.]/g, '')
  return iso.slice(0, 14)
}

export async function handleMedia(request, storeFactory) {
  const url = new URL(request.url)

  if (request.method === 'GET' || request.method === 'HEAD') {
    const file = extractFilename(url)
    const match = FILE_RE.exec(file)
    if (!match) return json(400, { error: 'invalid' })
    const mime = EXT_MIME[match[1]]
    try {
      const entry = await storeFactory().getWithMetadata(file, { type: 'arrayBuffer' })
      if (entry === null || entry.data === null) return json(404, { error: 'not_found' })
      const etag = entry.etag || `"${file}"`
      const headers = {
        'content-type': mime,
        'cache-control': 'public, max-age=31536000, immutable',
        'x-content-type-options': 'nosniff',
        etag,
      }
      if (request.headers.get('if-none-match') === etag) {
        return new Response(null, { status: 304, headers })
      }
      return new Response(request.method === 'HEAD' ? null : entry.data, { status: 200, headers })
    } catch {
      return json(503, { error: 'unavailable' })
    }
  }

  if (request.method !== 'POST') return json(405, { error: 'method' })
  if (!authorized(request)) return json(401, { error: 'unauthorized' })
  if (!sameOrigin(request)) return json(403, { error: 'origin' })

  const declared = Number(request.headers.get('content-length') || '0')
  if (declared > MAX_MEDIA_BYTES) return json(413, { error: 'too_large' })

  try {
    const ab = await request.arrayBuffer()
    if (ab.byteLength === 0) return json(400, { error: 'empty' })
    if (ab.byteLength > MAX_MEDIA_BYTES) return json(413, { error: 'too_large' })
    const buf = Buffer.from(ab)
    const format = detectImageFormat(buf)
    if (!format) return json(415, { error: 'unsupported_media' })

    const id = `ph-${stampNow()}-${randomBytes(12).toString('hex')}.${format.ext}`
    await storeFactory().set(id, ab, { metadata: { contentType: format.mime } })
    return json(201, { ok: true, id, url: `/api/media/${id}` })
  } catch {
    return json(503, { error: 'unavailable' })
  }
}

export default request => {
  const host = new URL(request.url).hostname
  const namespace =
    host === 'london-college-chile.netlify.app'
      ? 'production'
      : `preview-${createHash('sha256').update(host).digest('hex').slice(0, 16)}`
  return handleMedia(request, () => getStore({ name: `lc-media-${namespace}`, consistency: 'strong' }))
}
