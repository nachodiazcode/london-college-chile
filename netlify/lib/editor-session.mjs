import { createHmac, createHash, timingSafeEqual } from 'node:crypto'

export const COOKIE = '__Host-lc-editor'
const MAX_AGE = 8 * 60 * 60
export function sameSecret(a, b) {
  return timingSafeEqual(createHash('sha256').update(String(a)).digest(), createHash('sha256').update(String(b)).digest())
}
function signature(value) {
  return createHmac('sha256', process.env.EDITOR_PASSWORD || '').update(`${process.env.EDITOR_USER || 'london'}:${value}`).digest('base64url')
}
export function sessionCookie(now = Date.now()) {
  const expires = String(Math.floor(now / 1000) + MAX_AGE)
  return `${COOKIE}=${expires}.${signature(expires)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${MAX_AGE}`
}
export function clearCookie() {
  return `${COOKIE}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`
}
export function authorized(request, now = Date.now()) {
  if (!process.env.EDITOR_PASSWORD) return false
  const value = request.headers.get('cookie')?.split(';').map(v => v.trim()).find(v => v.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1)
  if (!value) return false
  const [expires, sig] = value.split('.')
  return /^\d+$/.test(expires) && Number(expires) > now / 1000 && sameSecret(sig, signature(expires))
}
export function sameOrigin(request) {
  return request.headers.get('origin') === new URL(request.url).origin
}
export function json(status, body, headers = {}) {
  return Response.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } })
}
