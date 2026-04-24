import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react'
import type { BoothLayout, CapturedPhoto, PhotoboothFlowState } from '../../shared/types'
import { defaultState, flowReducer } from './flowReducer'

interface FlowContextValue {
  state: PhotoboothFlowState
  setLayout: (layout: BoothLayout) => void
  setPhotoAtIndex: (index: number, photo: CapturedPhoto) => void
  setPhotos: (photos: CapturedPhoto[]) => void
  clearPhotos: () => void
  setCustomization: (value: Partial<PhotoboothFlowState['customization']>) => void
  resetAll: () => void
}

const PhotoboothFlowContext = createContext<FlowContextValue | null>(null)

export function PhotoboothFlowProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(flowReducer, defaultState)

  const value = useMemo<FlowContextValue>(
    () => ({
      state,
      setLayout: (layout) => dispatch({ type: 'set-layout', payload: layout }),
      setPhotoAtIndex: (index, photo) => dispatch({ type: 'set-photo', payload: { index, photo } }),
      setPhotos: (photos) => dispatch({ type: 'set-photos', payload: photos }),
      clearPhotos: () => dispatch({ type: 'clear-photos' }),
      setCustomization: (value) => dispatch({ type: 'set-customization', payload: value }),
      resetAll: () => dispatch({ type: 'reset-all' }),
    }),
    [state],
  )

  return <PhotoboothFlowContext.Provider value={value}>{children}</PhotoboothFlowContext.Provider>
}

export function usePhotoboothFlow() {
  const context = useContext(PhotoboothFlowContext)
  if (!context) {
    throw new Error('usePhotoboothFlow must be used within PhotoboothFlowProvider')
  }
  return context
}
