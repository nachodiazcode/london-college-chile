import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import ts from 'typescript'
import login from '../netlify/functions/editor-login.mjs'
import { handleContent } from '../netlify/functions/site-content.mjs'
import { handleMedia } from '../netlify/functions/media.mjs'
import { authorized, sessionCookie } from '../netlify/lib/editor-session.mjs'
import { validContent } from '../netlify/lib/content-schema.mjs'

process.env.EDITOR_USER = 'test-editor'
process.env.EDITOR_PASSWORD = 'test-password-only'
const source = readFileSync(new URL('../src/hooks/useCustomizer.tsx', import.meta.url), 'utf8').split('const CustomizerContext')[0].replace(/^import .*\n/gm, '')
const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2023, module: ts.ModuleKind.ESNext } }).outputText
const { DEFAULT_CUSTOMIZER_DATA: defaults } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`)
const origin = 'https://london-college-chile.netlify.app'
function request(path, method = 'GET', body, cookie = '') {
  return new Request(origin + path, { method, headers: { origin, 'content-type': 'application/json', cookie }, ...(body !== undefined ? { body: JSON.stringify(body) } : {}) })
}

test('server validates login, secure cookie, expiration, tampering and logout', async () => {
  assert.equal((await login(request('/api/editor-login', 'POST', { user: 'test-editor', password: 'wrong' }))).status, 401)
  assert.equal((await login(request('/api/editor-login', 'POST', null))).status, 401)
  const response = await login(request('/api/editor-login', 'POST', { user: 'test-editor', password: 'test-password-only' }))
  const cookie = response.headers.get('set-cookie')
  assert.match(cookie, /HttpOnly; Secure; SameSite=Strict/)
  assert.equal(authorized(request('/', 'GET', undefined, cookie)), true)
  assert.equal(authorized(request('/', 'GET', undefined, cookie.replace(/=\d+/, '=9999999999'))), false)
  assert.equal(authorized(request('/', 'GET', undefined, sessionCookie(Date.now() - 9 * 3600000))), false)
  assert.equal((await (await login(request('/api/editor-login', 'GET', undefined, cookie))).json()).ok, true)
  const logout = await login(request('/api/editor-login', 'DELETE', undefined, cookie))
  assert.match(logout.headers.get('set-cookie'), /Max-Age=0/)
  const crossOrigin = request('/api/editor-login', 'POST', {})
  crossOrigin.headers.set('origin', 'https://other.example')
  assert.equal((await login(crossOrigin)).status, 403)
})

test('content schema accepts current defaults and rejects broken shapes and unsafe links', () => {
  assert.equal(validContent(defaults), true)
  assert.equal(validContent({ ...defaults, slides: [] }), false)
  assert.equal(validContent({ ...defaults, niveles: [{ title: 'broken' }] }), false)
  assert.equal(validContent({ ...defaults, phoneLink: 'java\nscript:alert(1)' }), false)
  assert.equal(validContent({ ...defaults, dirImg: 'data:image/svg+xml;base64,PHN2Zz4=' }), false)
  assert.equal(validContent({ ...defaults, dirImg: 'data:image/png;base64,YWJj' }), true)
  // Legacy courseYears without photos/img remains valid
  assert.equal(
    validContent({
      ...defaults,
      courseYears: [{ year: '2026', courses: [{ name: 'NT1', tutor: 'Prof. Jefe' }] }],
    }),
    true,
  )
  // New courseYears with year photos and course cover img is valid
  assert.equal(
    validContent({
      ...defaults,
      courseYears: [
        {
          year: '2026',
          photos: [
            {
              id: 'yp-1',
              img: '/api/media/ph-20261115000000-0123456789abcdef01234567.webp',
              title: 'Licenciatura',
              caption: 'Promoción 2026',
              course: 'IV° Medio · Gastronomía',
              date: 'noviembre de 2026',
            },
          ],
          courses: [
            {
              name: 'IV° Medio · Gastronomía',
              tutor: 'Prof. Jefe',
              img: '/api/media/ph-20261115000000-0123456789abcdef01234567.webp',
            },
          ],
        },
      ],
    }),
    true,
  )
  // Unsafe javascript scheme inside year photos is rejected
  assert.equal(
    validContent({
      ...defaults,
      courseYears: [
        {
          year: '2026',
          photos: [{ id: 'x', img: 'javascript:alert(1)', title: '', caption: '', course: '', date: '' }],
          courses: [],
        },
      ],
    }),
    false,
  )
})

test('publication requires server session, persists shared content and rejects stale writes', async () => {
  let item = null
  let counter = 0
  const store = () => ({
    getWithMetadata: async () => item,
    setJSON: async (_key, data, options) => {
      if ((options.onlyIfNew && item) || (options.onlyIfMatch && options.onlyIfMatch !== item?.etag)) return { modified: false }
      item = { data, etag: String(++counter) }
      return { modified: true, etag: item.etag }
    },
  })
  assert.equal((await handleContent(request('/api/site-content', 'PUT', { data: defaults, version: null }), () => { throw Error('must not access store') })).status, 401)
  const cookie = sessionCookie()
  const body = { data: defaults, version: null }
  assert.equal((await handleContent(request('/api/site-content', 'PUT', body, cookie), store)).status, 200)
  assert.equal((await (await handleContent(request('/api/site-content'), store)).json()).data.collegeName, defaults.collegeName)
  assert.equal((await handleContent(request('/api/site-content', 'PUT', body, cookie), store)).status, 409)
  assert.equal((await handleContent(request('/api/site-content', 'PUT', { data: { ...defaults, collegeName: 'Published test' }, version: '1' }, cookie), store)).status, 200)
  assert.equal((await handleContent(request('/api/site-content', 'PUT', { data: {}, version: '2' }, cookie), store)).status, 400)
  const crossOrigin = request('/api/site-content', 'PUT', body, cookie)
  crossOrigin.headers.set('origin', 'https://other.example')
  assert.equal((await handleContent(crossOrigin, store)).status, 403)
  assert.equal((await handleContent(request('/api/site-content'), () => { throw Error('store offline') })).status, 503)
})

test('media endpoint enforces auth/origin/magic-bytes and serves immutable cached photos', async () => {
  const blobs = new Map()
  const mediaStore = () => ({
    set: async (key, ab, opts) => {
      blobs.set(key, { data: ab, etag: `"${key}"`, metadata: opts?.metadata || {} })
      return { modified: true, etag: `"${key}"` }
    },
    getWithMetadata: async key => blobs.get(key) || null,
  })

  // Minimal valid WebP header (RIFF....WEBP)
  const webpBytes = Buffer.from([
    0x52, 0x49, 0x46, 0x46, 0x14, 0x00, 0x00, 0x00,
    0x57, 0x45, 0x42, 0x50, 0x56, 0x50, 0x38, 0x20,
  ])
  const cookie = sessionCookie()

  // Unauthenticated rejected
  const unauthReq = new Request(origin + '/api/media', {
    method: 'POST',
    headers: { origin, 'content-type': 'image/webp' },
    body: webpBytes,
  })
  assert.equal((await handleMedia(unauthReq, mediaStore)).status, 401)

  // Cross-origin rejected
  const crossReq = new Request(origin + '/api/media', {
    method: 'POST',
    headers: { origin: 'https://evil.example', 'content-type': 'image/webp', cookie },
    body: webpBytes,
  })
  assert.equal((await handleMedia(crossReq, mediaStore)).status, 403)

  // SVG / script payload disguised as image/webp rejected
  const svgReq = new Request(origin + '/api/media', {
    method: 'POST',
    headers: { origin, 'content-type': 'image/webp', cookie },
    body: Buffer.from('<svg onload="alert(1)"></svg>'),
  })
  assert.equal((await handleMedia(svgReq, mediaStore)).status, 415)

  // Valid WebP upload succeeds
  const uploadReq = new Request(origin + '/api/media', {
    method: 'POST',
    headers: { origin, 'content-type': 'image/webp', cookie },
    body: webpBytes,
  })
  const uploadRes = await handleMedia(uploadReq, mediaStore)
  assert.equal(uploadRes.status, 201)
  const uploaded = await uploadRes.json()
  assert.equal(uploaded.ok, true)
  assert.match(uploaded.url, /^\/api\/media\/ph-\d{14}-[a-f0-9]{24}\.webp$/)

  // Public GET serves immutable bytes and ETag 304
  const getRes = await handleMedia(new Request(origin + uploaded.url), mediaStore)
  assert.equal(getRes.status, 200)
  assert.equal(getRes.headers.get('content-type'), 'image/webp')
  assert.match(getRes.headers.get('cache-control'), /immutable/)
  assert.deepEqual(Buffer.from(await getRes.arrayBuffer()), webpBytes)

  const cachedRes = await handleMedia(
    new Request(origin + uploaded.url, { headers: { 'if-none-match': `"${uploaded.id}"` } }),
    mediaStore,
  )
  assert.equal(cachedRes.status, 304)

  // Path traversal rejected
  assert.equal((await handleMedia(new Request(origin + '/api/media/..%2Fsecret'), mediaStore)).status, 400)
})

test('filename title cleaner ignores camera/WhatsApp noise and preserves human titles', async () => {
  const uploadSrc = readFileSync(new URL('../src/lib/photoUpload.ts', import.meta.url), 'utf8')
  const uploadJs = ts.transpileModule(uploadSrc, {
    compilerOptions: { target: ts.ScriptTarget.ES2023, module: ts.ModuleKind.ESNext },
  }).outputText
  const { cleanPhotoTitleFromFilename } = await import(
    `data:text/javascript;base64,${Buffer.from(uploadJs).toString('base64')}`
  )
  assert.equal(cleanPhotoTitleFromFilename('IMG_4829.JPG'), '')
  assert.equal(cleanPhotoTitleFromFilename('WhatsApp Image 2026-11-14 at 18.22.10.jpeg'), '')
  assert.equal(cleanPhotoTitleFromFilename('PXL_20261110_142233.webp'), '')
  assert.equal(cleanPhotoTitleFromFilename('550e8400-e29b-41d4-a716-446655440000.png'), '')
  assert.equal(cleanPhotoTitleFromFilename('Licenciatura 4 Medio Gastronomia.jpg'), 'Licenciatura 4 Medio Gastronomia')
})
