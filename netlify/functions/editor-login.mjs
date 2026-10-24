import { createHash, timingSafeEqual } from 'node:crypto'

function sameSecret(left, right) {
  const a = createHash('sha256').update(String(left)).digest()
  const b = createHash('sha256').update(String(right)).digest()
  return timingSafeEqual(a, b)
}

export function verifyEditorLogin(user, password, expectedUser, expectedPassword) {
  const expectedPass = String(expectedPassword || '')
  const expectedName = String(expectedUser || '').trim()
  if (!expectedPass || !expectedName) return { ok: false, error: 'not_configured' }
  const userOk = sameSecret(String(user || '').trim(), expectedName)
  const passOk = sameSecret(String(password || ''), expectedPass)
  if (!userOk || !passOk) return { ok: false, error: 'invalid' }
  return { ok: true }
}

function json(statusCode, body) {
  return {
    statusCode,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    body: JSON.stringify(body),
  }
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') return json(405, { ok: false, error: 'method' })
  let body = {}
  try {
    body = JSON.parse(event.body || '{}')
  } catch {
    return json(400, { ok: false, error: 'invalid' })
  }
  const result = verifyEditorLogin(
    body.user,
    body.password,
    process.env.EDITOR_USER || 'london',
    process.env.EDITOR_PASSWORD || '',
  )
  if (result.error === 'not_configured') return json(503, result)
  if (!result.ok) return json(401, result)
  return json(200, result)
}
