import type { CapturedPhoto, CustomizationState } from './types'

interface ComposeStripArgs {
  photos: CapturedPhoto[]
  customization: CustomizationState
}

export async function composeStripDataUrl({ photos, customization }: ComposeStripArgs) {
  const width = 620
  const framePadding = 26
  const slotHeight = 470
  const gap = 18
  const dateSpace = customization.showDate ? 60 : 24
  const height = framePadding * 2 + photos.length * slotHeight + (photos.length - 1) * gap + dateSpace

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is not supported')

  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, width, height)

  const borderWidth = customization.borderStyle === 'thick' ? 20 : customization.borderStyle === 'film' ? 10 : 6
  ctx.lineWidth = borderWidth
  ctx.strokeStyle = '#000'
  ctx.strokeRect(borderWidth / 2, borderWidth / 2, width - borderWidth, height - borderWidth)

  for (const [index, photo] of photos.entries()) {
    // The image decode must finish before canvas drawing.
    const image = await loadImage(photo.dataUrl)
    const y = framePadding + index * (slotHeight + gap)
    const photoWidth = width - framePadding * 2
    const drawWidth = photoWidth * customization.stripScale
    const drawHeight = slotHeight * customization.stripScale
    const x = framePadding + (photoWidth - drawWidth) / 2
    const centeredY = y + (slotHeight - drawHeight) / 2
    ctx.drawImage(image, x, centeredY, drawWidth, drawHeight)
  }

  if (customization.showDate) {
    ctx.fillStyle = '#000'
    ctx.font = '24px "Noto Sans", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(new Date().toLocaleDateString(), width / 2, height - 20)
  }

  return canvas.toDataURL('image/jpeg', 0.95)
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Could not load image'))
    image.src = src
  })
}
