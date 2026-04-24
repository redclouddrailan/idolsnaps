import { describe, expect, it } from 'vitest'
import { LAYOUT_OPTIONS } from './layouts'

describe('LAYOUT_OPTIONS', () => {
  it('defines supported layouts for selection', () => {
    expect(LAYOUT_OPTIONS.length).toBeGreaterThanOrEqual(4)
    for (const layout of LAYOUT_OPTIONS) {
      expect(layout.id).toBeTruthy()
      expect(layout.slots).toBeGreaterThan(0)
      expect(layout.aspectRatio).toBeGreaterThan(0)
    }
  })
})
