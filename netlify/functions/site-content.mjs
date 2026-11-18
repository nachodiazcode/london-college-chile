import { createHash } from 'node:crypto'
import { getStore } from '@netlify/blobs'
import { authorized, json, sameOrigin } from '../lib/editor-session.mjs'
import { validContent } from '../lib/content-schema.mjs'

export async function handleContent(request, storeFactory) {
  if (!['GET', 'PUT'].includes(request.method)) return json(405, { error: 'method' })
  if (request.method === 'PUT') {
    if (!authorized(request)) return json(401, { error: 'unauthorized' })
    if (!sameOrigin(request)) return json(403, { error: 'origin' })
    if (!request.headers.get('content-type')?.startsWith('application/json')) return json(415, { error: 'format' })
  }
  try {
    if (request.method === 'GET') {
      const item = await storeFactory().getWithMetadata('published', { type: 'json' })
      return json(200, { data: item?.data || null, version: item?.etag || null })
    }
    const raw = await request.text()
    if (Buffer.byteLength(raw) > 4_000_000) return json(413, { error: 'too_large' })
    let body
    try { body = JSON.parse(raw) } catch { return json(400, { error: 'invalid' }) }
    if (!validContent(body?.data) || !(body.version === null || typeof body.version === 'string')) return json(400, { error: 'invalid' })
    const result = await storeFactory().setJSON('published', body.data, body.version === null ? { onlyIfNew: true } : { onlyIfMatch: body.version })
    if (!result.modified) return json(409, { error: 'conflict' })
    return json(200, { ok: true, version: result.etag })
  } catch {
    return json(503, { error: 'unavailable' })
  }
}
export default request => {
  const host = new URL(request.url).hostname
  const namespace = host === 'london-college-chile.netlify.app' ? 'production' : `preview-${createHash('sha256').update(host).digest('hex').slice(0, 16)}`
  return handleContent(request, () => getStore({ name: `lc-content-${namespace}`, consistency: 'strong' }))
}
