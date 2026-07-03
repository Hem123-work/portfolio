"use client"

import { create } from "zustand"
import type { SectionId } from "@/lib/portfolio-data"

type PortfolioState = {
  /** Currently focused section, or null when nothing is selected. */
  active: SectionId | null
  /** True while the intro loader is still on screen. */
  loaded: boolean
  /** Hovered object id (for cursor + dimming other objects). */
  hovered: SectionId | null

  setActive: (s: SectionId | null) => void
  setLoaded: (v: boolean) => void
  setHovered: (s: SectionId | null) => void
}

export const usePortfolio = create<PortfolioState>((set) => ({
  active: null,
  loaded: false,
  hovered: null,
  setActive: (s) => set({ active: s }),
  setLoaded: (v) => set({ loaded: v }),
  setHovered: (s) => set({ hovered: s }),
}))

/** Map each section to its camera target (position + look-at). */
export const CAMERA_VIEWS: Record<
  SectionId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  projects: { pos: [0.4, 1.55, 2.0], target: [0, 1.25, -0.4] },
  database: { pos: [-1.7, 1.2, 1.6], target: [-2.05, 1.0, -0.4] },
  data: { pos: [1.3, 1.15, 1.7], target: [0.9, 0.95, -0.2] },
  ai: { pos: [-0.4, 1.55, 1.9], target: [-0.55, 1.45, -0.45] },
  contact: { pos: [1.5, 1.3, 1.9], target: [1.1, 1.35, -0.3] },
}

export const DEFAULT_VIEW = {
  pos: [2.6, 2.2, 4.2] as [number, number, number],
  target: [0, 1.1, -0.4] as [number, number, number],
}
