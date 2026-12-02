import { create } from 'zustand'
import { detectTier, type Tier } from '../lib/tier'

type AppState = {
  tier: Tier
  fontsReady: boolean
  sceneMounted: boolean
  sceneReady: boolean
  introDone: boolean
  soundOn: boolean
  musicOn: boolean
  radioOpen: boolean
  cartOpen: boolean
  canvasActive: boolean
  set: (p: Partial<AppState>) => void
}

export const useApp = create<AppState>((set) => ({
  tier: detectTier(),
  fontsReady: false,
  sceneMounted: false,
  sceneReady: false,
  introDone: false,
  soundOn: false,
  musicOn: false,
  radioOpen: false,
  cartOpen: false,
  canvasActive: true,
  set: (p) => set(p),
}))
