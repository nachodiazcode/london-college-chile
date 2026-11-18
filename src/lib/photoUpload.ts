export type UploadStage = 'queued' | 'optimizing' | 'uploading' | 'done' | 'error'

export interface BatchUploadItem {
  localId: string
  fileName: string
  previewUrl: string
  stage: UploadStage
  url?: string
  suggestedTitle: string
  error?: string
}

const CAMERA_NOISE_RE =
  /^(?:img|dsc|dscn|dscf|pxl|mvimg|vid|pic|photo|image|sam|gop[r\d]|dji|screenshot|captura(?:\s+de\s+pantalla)?|whatsapp\s+image|signal-\d+|telegram|frame|untitled|sin[\s_-]*titulo|nuevo|copy|copia)[\s_.-]*\d*/i
const UUID_OR_DIGITS_RE = /^(?:[0-9a-f]{8,}(?:-[0-9a-f]{4,})+|\d+[\d_.\s-]*)$/i

/**
 * Extracts a clean human title only when the filename looks genuinely descriptive
 * (e.g. "Licenciatura 4 Medio.jpg" -> "Licenciatura 4 Medio").
 * Returns "" for camera/WhatsApp/UUID filenames so batch uploads look clean and editorial.
 */
export function cleanPhotoTitleFromFilename(fileName: string): string {
  const withoutExt = fileName.replace(/\.[^.]+$/, '').trim()
  if (!withoutExt) return ''
  if (CAMERA_NOISE_RE.test(withoutExt) || UUID_OR_DIGITS_RE.test(withoutExt)) return ''
  const normalized = withoutExt.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
  if (normalized.length < 3 || normalized.length > 90) return ''
  if (CAMERA_NOISE_RE.test(normalized) || UUID_OR_DIGITS_RE.test(normalized)) return ''
  return normalized.charAt(0).toUpperCase() + normalized.slice(1)
}

async function decodeImageElement(file: File): Promise<{
  source: CanvasImageSource
  width: number
  height: number
  cleanup: () => void
}> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file)
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => bitmap.close(),
      }
    } catch {
      // Fallback to HTMLImageElement below
    }
  }

  const objectUrl = URL.createObjectURL(file)
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      resolve({
        source: img,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        cleanup: () => URL.revokeObjectURL(objectUrl),
      })
    }
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('No se pudo leer el archivo de imagen. Usa formato JPG, PNG o WebP.'))
    }
    img.src = objectUrl
  })
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise(resolve => {
    canvas.toBlob(blob => resolve(blob), type, quality)
  })
}

export async function optimizeImageFile(
  file: File,
  maxDimension = 1920,
  quality = 0.86,
): Promise<{ blob: Blob; width: number; height: number }> {
  if (!file.type.startsWith('image/') && !/\.(jpe?g|png|webp|gif|avif|heic|heif)$/i.test(file.name)) {
    throw new Error(`"${file.name}" no es una imagen compatible.`)
  }

  // Keep reasonably sized GIFs untouched so animations stay intact
  if (file.type === 'image/gif' && file.size <= 4_500_000) {
    return { blob: file, width: 0, height: 0 }
  }

  const decoded = await decodeImageElement(file)
  try {
    const { source, width: origW, height: origH } = decoded
    if (!origW || !origH) {
      throw new Error(`No se pudieron leer las dimensiones de "${file.name}".`)
    }

    const scale = Math.min(1, maxDimension / Math.max(origW, origH))
    const targetW = Math.max(1, Math.round(origW * scale))
    const targetH = Math.max(1, Math.round(origH * scale))

    // If already a compact WebP/JPEG at or below target resolution, skip re-encoding
    if (
      scale === 1 &&
      file.size <= 450_000 &&
      (file.type === 'image/webp' || file.type === 'image/jpeg')
    ) {
      return { blob: file, width: origW, height: origH }
    }

    const canvas = document.createElement('canvas')
    canvas.width = targetW
    canvas.height = targetH
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      return { blob: file, width: origW, height: origH }
    }
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(source, 0, 0, targetW, targetH)

    let encoded = await canvasToBlob(canvas, 'image/webp', quality)
    if (!encoded || encoded.type !== 'image/webp') {
      encoded = await canvasToBlob(canvas, 'image/jpeg', quality)
    }
    if (!encoded) {
      throw new Error(`No se pudo optimizar "${file.name}".`)
    }

    // If original supported format was smaller than re-encoded and under server cap, keep original
    if (
      encoded.size > file.size &&
      file.size <= 2_500_000 &&
      ['image/webp', 'image/jpeg', 'image/png'].includes(file.type)
    ) {
      return { blob: file, width: targetW, height: targetH }
    }

    return { blob: encoded, width: targetW, height: targetH }
  } finally {
    decoded.cleanup()
  }
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result)
      else reject(new Error('No se pudo procesar la fotografía.'))
    }
    reader.onerror = () => reject(new Error('No se pudo procesar la fotografía.'))
    reader.readAsDataURL(blob)
  })
}

export async function uploadPhotoFile(
  file: File,
  onStage?: (stage: 'optimizing' | 'uploading') => void,
): Promise<{ url: string; width: number; height: number; suggestedTitle: string }> {
  onStage?.('optimizing')
  const { blob, width, height } = await optimizeImageFile(file)
  const suggestedTitle = cleanPhotoTitleFromFilename(file.name)

  onStage?.('uploading')
  const response = await fetch('/api/media', {
    method: 'POST',
    headers: { 'content-type': blob.type || 'application/octet-stream' },
    body: blob,
  })

  if (response.status === 404 && blob.size <= 350_000) {
    // Graceful fallback only if media endpoint is absent in a static preview
    const dataUrl = await blobToDataUrl(blob)
    return { url: dataUrl, width, height, suggestedTitle }
  }

  const payload = (await response.json().catch(() => ({}))) as {
    ok?: boolean
    url?: string
    error?: string
  }

  if (!response.ok || !payload.ok || !payload.url) {
    if (response.status === 401) {
      throw new Error('Tu sesión de edición venció. Vuelve a iniciar sesión para subir fotografías.')
    }
    if (response.status === 413) {
      throw new Error(`"${file.name}" supera el tamaño máximo permitido (8 MB).`)
    }
    if (response.status === 415) {
      throw new Error(`"${file.name}" usa un formato no compatible. Usa JPG, PNG, WebP o GIF.`)
    }
    if (response.status === 429) {
      throw new Error('Demasiadas subidas seguidas. Espera unos segundos y vuelve a intentar.')
    }
    throw new Error('No se pudo subir la fotografía al servidor. Intenta nuevamente.')
  }

  return { url: payload.url, width, height, suggestedTitle }
}

export async function uploadPhotoBatch(
  files: File[],
  options: {
    concurrency?: number
    onUpdate?: (items: BatchUploadItem[]) => void
  } = {},
): Promise<BatchUploadItem[]> {
  const concurrency = Math.max(1, Math.min(options.concurrency ?? 3, 5))
  const items: BatchUploadItem[] = files.map((file, idx) => ({
    localId: `up-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
    fileName: file.name,
    previewUrl: URL.createObjectURL(file),
    stage: 'queued',
    suggestedTitle: cleanPhotoTitleFromFilename(file.name),
  }))

  const emit = () => {
    options.onUpdate?.(items.map(item => ({ ...item })))
  }
  emit()

  let cursor = 0
  const worker = async () => {
    while (cursor < files.length) {
      const index = cursor++
      const file = files[index]
      try {
        const result = await uploadPhotoFile(file, stage => {
          items[index] = { ...items[index], stage }
          emit()
        })
        items[index] = {
          ...items[index],
          stage: 'done',
          url: result.url,
          suggestedTitle: result.suggestedTitle,
        }
        emit()
      } catch (err) {
        items[index] = {
          ...items[index],
          stage: 'error',
          error: err instanceof Error ? err.message : 'Error al subir fotografía.',
        }
        emit()
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, files.length) }, () => worker()))
  return items
}

export function revokeBatchPreviews(items: BatchUploadItem[]) {
  for (const item of items) {
    if (item.previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(item.previewUrl)
    }
  }
}
