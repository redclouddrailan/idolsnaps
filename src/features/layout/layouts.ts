import type { BoothLayout } from '../../shared/types'

export const LAYOUT_OPTIONS: BoothLayout[] = [
  {
    id: 'classic-3',
    name: 'Classic Strip',
    description: '3 photos, vertical',
    slots: 3,
    aspectRatio: 0.34,
  },
  {
    id: 'tall-4',
    name: 'Tall Strip',
    description: '4 photos, vertical',
    slots: 4,
    aspectRatio: 0.34,
  },
  {
    id: 'polaroid-1',
    name: 'Polaroid',
    description: 'Single large frame',
    slots: 1,
    aspectRatio: 0.8,
  },
  {
    id: 'grid-2x2',
    name: '2x2 Grid',
    description: '4 photos, square grid',
    slots: 4,
    aspectRatio: 1,
  },
]
