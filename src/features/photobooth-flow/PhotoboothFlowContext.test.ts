import { describe, expect, it } from 'vitest'
import { LAYOUT_OPTIONS } from '../layout/layouts'
import { defaultState, flowReducer } from './flowReducer'

describe('flowReducer', () => {
  it('stores selected layout and resets photos', () => {
    const withPhoto = flowReducer(defaultState, {
      type: 'set-photo',
      payload: { index: 0, photo: { id: 'photo-1', dataUrl: 'data:mock' } },
    })
    const next = flowReducer(withPhoto, { type: 'set-layout', payload: LAYOUT_OPTIONS[0] })
    expect(next.selectedLayout?.id).toBe(LAYOUT_OPTIONS[0].id)
    expect(next.capturedPhotos).toHaveLength(0)
  })

  it('updates customization with partial payloads', () => {
    const next = flowReducer(defaultState, {
      type: 'set-customization',
      payload: { showDate: true },
    })
    expect(next.customization.showDate).toBe(true)
    expect(next.customization.borderStyle).toBe('clean')
  })
})
