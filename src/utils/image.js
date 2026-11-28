/**
 * Image helpers for owner photo uploads.
 * Photos are downscaled on a canvas (max 800px on the long side) and stored
 * as JPEG data URLs in localStorage, so uploads stay small and never break
 * the 5MB-ish localStorage quota. Raw files over ~800KB are rejected first.
 */

export const MAX_FILE_BYTES = 800 * 1024 // ~800 KB
export const MAX_DIMENSION = 800

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Gagal membaca file.'))
    reader.readAsDataURL(file)
  })
}

function loadImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('File bukan gambar yang valid.'))
    img.src = dataUrl
  })
}

/** Downscale an image data URL to at most MAX_DIMENSION px, output JPEG. */
export async function downscaleImage(dataUrl, maxDim = MAX_DIMENSION) {
  const img = await loadImage(dataUrl)
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height))
  if (scale === 1) {
    // Already small enough — still re-encode as JPEG to keep size predictable.
    if (dataUrl.startsWith('data:image/jpeg')) return dataUrl
  }
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(img.width * scale))
  canvas.height = Math.max(1, Math.round(img.height * scale))
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', 0.85)
}

/**
 * Validate + process a File picked in the dashboard.
 * Returns { dataUrl } or throws an Error with a user-facing message.
 */
export async function processUpload(file) {
  if (!file) throw new Error('Tidak ada file yang dipilih.')
  if (!file.type.startsWith('image/')) {
    throw new Error('File harus berupa gambar (JPG/PNG/WebP).')
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error(
      `Ukuran file ${(file.size / 1024).toFixed(0)} KB melebihi batas 800 KB. Coba foto yang lebih kecil.`,
    )
  }
  const raw = await fileToDataUrl(file)
  const dataUrl = await downscaleImage(raw)
  if (dataUrl.length > 900_000) {
    throw new Error('Foto hasil kompresi masih terlalu besar untuk disimpan.')
  }
  return { dataUrl }
}
