import { authorized, clearCookie, json, sameOrigin, sameSecret, sessionCookie } from '../lib/editor-session.mjs'

export function verifyEditorLogin(user, password, expectedUser, expectedPassword) {
  const expectedName = String(expectedUser || '').trim()
  const expectedPass = String(expectedPassword || '')
  if (!expectedName || !expectedPass) return { ok: false, error: 'not_configured' }
  const userOk = sameSecret(String(user || '').trim(), expectedName)
  const passOk = sameSecret(String(password || ''), expectedPass)
  return userOk && passOk ? { ok: true } : { ok: false, error: 'invalid' }
}

export default async function login(request) {
  if (request.method === 'GET') return json(200, { ok: authorized(request) })
  if (!['POST', 'DELETE'].includes(request.method)) return json(405, { ok: false, error: 'method' })
  if (!sameOrigin(request)) return json(403, { ok: false, error: 'origin' })
  if (request.method === 'DELETE') return json(200, { ok: true }, { 'set-cookie': clearCookie() })
  if (!request.headers.get('content-type')?.startsWith('application/json')) return json(415, { ok: false })
  const raw = await request.text()
  if (raw.length > 4096) return json(413, { ok: false })
  let body
  try { body = JSON.parse(raw) } catch { return json(400, { ok: false, error: 'invalid' }) }
  const result = verifyEditorLogin(body?.user, body?.password, process.env.EDITOR_USER || 'london', process.env.EDITOR_PASSWORD)
  if (!result.ok) return json(result.error === 'not_configured' ? 503 : 401, result)
  return json(200, result, { 'set-cookie': sessionCookie() })
}

export const config = { rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ['ip', 'domain'] } }
