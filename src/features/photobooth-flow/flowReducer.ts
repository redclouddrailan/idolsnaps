import type { BoothLayout, CapturedPhoto, PhotoboothFlowState } from '../../shared/types'

export type FlowAction =
  | { type: 'set-layout'; payload: BoothLayout }
  | { type: 'set-photo'; payload: { index: number; photo: CapturedPhoto } }
  | { type: 'set-photos'; payload: CapturedPhoto[] }
  | { type: 'clear-photos' }
  | { type: 'set-customization'; payload: Partial<PhotoboothFlowState['customization']> }
  | { type: 'reset-all' }

export const defaultState: PhotoboothFlowState = {
  selectedLayout: null,
  capturedPhotos: [],
  customization: {
    borderStyle: 'clean',
    showDate: false,
    stripScale: 1,
  },
}

export function flowReducer(state: PhotoboothFlowState, action: FlowAction): PhotoboothFlowState {
  switch (action.type) {
    case 'set-layout':
      return {
        ...state,
        selectedLayout: action.payload,
        capturedPhotos: [],
      }
    case 'set-photo': {
      const next = [...state.capturedPhotos]
      next[action.payload.index] = action.payload.photo
      return { ...state, capturedPhotos: next }
    }
    case 'set-photos':
      return { ...state, capturedPhotos: action.payload }
    case 'clear-photos':
      return { ...state, capturedPhotos: [] }
    case 'set-customization':
      return {
        ...state,
        customization: {
          ...state.customization,
          ...action.payload,
        },
      }
    case 'reset-all':
      return defaultState
    default:
      return state
  }
}
