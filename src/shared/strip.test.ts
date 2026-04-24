import { beforeEach, describe, expect, it, vi } from 'vitest'
import { composeStripDataUrl } from './strip'

describe('composeStripDataUrl', () => {
  beforeEach(() => {
    const originalCreateElement = document.createElement.bind(document)
    const ctx = {
      fillStyle: '',
      lineWidth: 0,
      strokeStyle: '',
      font: '',
      textAlign: 'left',
      fillRect: vi.fn(),
      strokeRect: vi.fn(),
      drawImage: vi.fn(),
      fillText: vi.fn(),
    }
    vi.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
      if (tagName === 'canvas') {
        return {
          width: 0,
          height: 0,
          getContext: vi.fn(() => ctx),
          toDataURL: vi.fn(() => 'data:image/jpeg;base64,mock'),
        } as unknown as HTMLCanvasElement
      }
      return originalCreateElement(tagName)
    })

    class MockImage {
      onload: (() => void) | null = null
      onerror: (() => void) | null = null
      set src(_value: string) {
        this.onload?.()
      }
    }
    // @ts-expect-error Test-only mock image.
    global.Image = MockImage
  })

  it('renders a composed strip data url', async () => {
    const dataUrl = await composeStripDataUrl({
      photos: [
        { id: '1', dataUrl: 'data:image/jpeg;base64,1' },
        { id: '2', dataUrl: 'data:image/jpeg;base64,2' },
      ],
      customization: {
        borderStyle: 'clean',
        showDate: true,
        stripScale: 1,
      },
    })

    expect(dataUrl).toContain('data:image/jpeg;base64')
  })
})
