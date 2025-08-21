'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ViewMode = 'good' | 'bad'
export type EmulationMode = 'none' | 'blind' | 'one-handed' | 'cognitive' | 'colorblind'
export type ColorBlindType = 'deuteranopia' | 'tritanopia' | 'protanopia'
export type ContrastMode = 'normal' | 'high'

interface A11yState {
  // View state
  viewMode: ViewMode
  setViewMode: (mode: ViewMode) => void
  
  // Emulation modes
  emulationMode: EmulationMode
  setEmulationMode: (mode: EmulationMode) => void
  colorBlindType: ColorBlindType
  setColorBlindType: (type: ColorBlindType) => void
  
  // UI preferences
  contrastMode: ContrastMode
  setContrastMode: (mode: ContrastMode) => void
  darkMode: boolean
  setDarkMode: (enabled: boolean) => void
  
  // Screen reader simulation
  speechEnabled: boolean
  setSpeechEnabled: (enabled: boolean) => void
  speechRate: number
  setSpeechRate: (rate: number) => void
  
  // Accessibility inspector
  inspectorEnabled: boolean
  setInspectorEnabled: (enabled: boolean) => void
  showFocusPath: boolean
  setShowFocusPath: (enabled: boolean) => void
  showARIA: boolean
  setShowARIA: (enabled: boolean) => void
  
  // Current pattern
  currentPattern: string
  setCurrentPattern: (pattern: string) => void
  
  // Audit results
  lastAuditResult: unknown
  setLastAuditResult: (result: unknown) => void
}

export const useA11yStore = create<A11yState>()(
  persist(
    (set) => ({
      // View state
      viewMode: 'good',
      setViewMode: (mode) => set({ viewMode: mode }),
      
      // Emulation modes
      emulationMode: 'none',
      setEmulationMode: (mode) => set({ emulationMode: mode }),
      colorBlindType: 'deuteranopia',
      setColorBlindType: (type) => set({ colorBlindType: type }),
      
      // UI preferences
      contrastMode: 'normal',
      setContrastMode: (mode) => set({ contrastMode: mode }),
      darkMode: false,
      setDarkMode: (enabled) => set({ darkMode: enabled }),
      
      // Screen reader simulation
      speechEnabled: false,
      setSpeechEnabled: (enabled) => set({ speechEnabled: enabled }),
      speechRate: 1.0,
      setSpeechRate: (rate) => set({ speechRate: rate }),
      
      // Accessibility inspector
      inspectorEnabled: false,
      setInspectorEnabled: (enabled) => set({ inspectorEnabled: enabled }),
      showFocusPath: false,
      setShowFocusPath: (enabled) => set({ showFocusPath: enabled }),
      showARIA: false,
      setShowARIA: (enabled) => set({ showARIA: enabled }),
      
      // Current pattern
      currentPattern: '',
      setCurrentPattern: (pattern) => set({ currentPattern: pattern }),
      
      // Audit results
      lastAuditResult: null as unknown,
      setLastAuditResult: (result: unknown) => set({ lastAuditResult: result }),
    }),
    {
      name: 'a11y-storage',
      partialize: (state) => ({
        viewMode: state.viewMode,
        emulationMode: state.emulationMode,
        colorBlindType: state.colorBlindType,
        contrastMode: state.contrastMode,
        darkMode: state.darkMode,
        speechEnabled: state.speechEnabled,
        speechRate: state.speechRate,
        inspectorEnabled: state.inspectorEnabled,
        showFocusPath: state.showFocusPath,
        showARIA: state.showARIA,
      }),
    }
  )
)

// Helper hooks for specific state slices
export const useViewMode = () => {
  const viewMode = useA11yStore((s) => s.viewMode)
  const setViewMode = useA11yStore((s) => s.setViewMode)
  return { viewMode, setViewMode }
}

export const useEmulationMode = () => {
  const emulationMode = useA11yStore((s) => s.emulationMode)
  const setEmulationMode = useA11yStore((s) => s.setEmulationMode)
  const colorBlindType = useA11yStore((s) => s.colorBlindType)
  const setColorBlindType = useA11yStore((s) => s.setColorBlindType)
  return { emulationMode, setEmulationMode, colorBlindType, setColorBlindType }
}

export const useUIPreferences = () => {
  const contrastMode = useA11yStore((s) => s.contrastMode)
  const setContrastMode = useA11yStore((s) => s.setContrastMode)
  const darkMode = useA11yStore((s) => s.darkMode)
  const setDarkMode = useA11yStore((s) => s.setDarkMode)
  return { contrastMode, setContrastMode, darkMode, setDarkMode }
}

export const useSpeechSimulation = () => {
  const speechEnabled = useA11yStore((s) => s.speechEnabled)
  const setSpeechEnabled = useA11yStore((s) => s.setSpeechEnabled)
  const speechRate = useA11yStore((s) => s.speechRate)
  const setSpeechRate = useA11yStore((s) => s.setSpeechRate)
  return { speechEnabled, setSpeechEnabled, speechRate, setSpeechRate }
}

export const useInspector = () => {
  const inspectorEnabled = useA11yStore((s) => s.inspectorEnabled)
  const setInspectorEnabled = useA11yStore((s) => s.setInspectorEnabled)
  const showFocusPath = useA11yStore((s) => s.showFocusPath)
  const setShowFocusPath = useA11yStore((s) => s.setShowFocusPath)
  const showARIA = useA11yStore((s) => s.showARIA)
  const setShowARIA = useA11yStore((s) => s.setShowARIA)
  return { inspectorEnabled, setInspectorEnabled, showFocusPath, setShowFocusPath, showARIA, setShowARIA }
} 