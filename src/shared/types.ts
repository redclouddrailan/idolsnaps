export type StepKey =
  | 'landing'
  | 'layout'
  | 'capture'
  | 'review'
  | 'customize'
  | 'export'

export interface BoothLayout {
  id: string
  name: string
  description: string
  slots: number
  aspectRatio: number
}

export interface CapturedPhoto {
  id: string
  dataUrl: string
}

export interface CustomizationState {
  borderStyle: 'clean' | 'thick' | 'film'
  showDate: boolean
  stripScale: number
}

export interface PhotoboothFlowState {
  selectedLayout: BoothLayout | null
  capturedPhotos: CapturedPhoto[]
  customization: CustomizationState
}
