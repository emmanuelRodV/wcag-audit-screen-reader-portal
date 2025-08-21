export interface SpeechOptions {
  rate?: number
  pitch?: number
  volume?: number
  voice?: SpeechSynthesisVoice
}

export class SpeechSimulator {
  private synthesis: SpeechSynthesis
  private utterance: SpeechSynthesisUtterance | null = null
  private isEnabled = false

  constructor() {
    this.synthesis = window.speechSynthesis
  }

  enable() {
    this.isEnabled = true
  }

  disable() {
    this.isEnabled = false
    this.stop()
  }

  isSupported(): boolean {
    return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
  }

  speak(text: string, options: SpeechOptions = {}) {
    if (!this.isEnabled || !this.isSupported()) return

    this.stop()

    this.utterance = new SpeechSynthesisUtterance(text)
    this.utterance.rate = options.rate || 1
    this.utterance.pitch = options.pitch || 1
    this.utterance.volume = options.volume || 1
    this.utterance.voice = options.voice || null

    this.synthesis.speak(this.utterance)
  }

  stop() {
    if (this.synthesis.speaking) {
      this.synthesis.cancel()
    }
  }

  pause() {
    if (this.synthesis.speaking) {
      this.synthesis.pause()
    }
  }

  resume() {
    if (this.synthesis.paused) {
      this.synthesis.resume()
    }
  }

  getVoices(): SpeechSynthesisVoice[] {
    return this.synthesis.getVoices()
  }

  // Simulate screen reader announcements
  announceRole(role: string, name?: string) {
    const text = name ? `${name}, ${role}` : role
    this.speak(text, { rate: 1.2 })
  }

  announceState(state: string) {
    this.speak(state, { rate: 1.1 })
  }

  announceNavigation(direction: 'next' | 'previous', item: string) {
    this.speak(`${direction} ${item}`, { rate: 1.3 })
  }

  announceError(message: string) {
    this.speak(`Error: ${message}`, { rate: 0.9, pitch: 0.8 })
  }

  announceSuccess(message: string) {
    this.speak(`Success: ${message}`, { rate: 1.1, pitch: 1.2 })
  }
}

// Global speech simulator instance
export const speechSimulator = new SpeechSimulator()

// Helper function to simulate screen reader output for an element
export function simulateScreenReaderOutput(element: HTMLElement): string {
  const role = element.getAttribute('role') || element.tagName.toLowerCase()
  const name = element.getAttribute('aria-label') || 
               element.getAttribute('aria-labelledby') || 
               element.textContent?.trim() || 
               'No accessible name'
  
  const state = element.getAttribute('aria-expanded') || 
                element.getAttribute('aria-pressed') || 
                element.getAttribute('aria-checked') || 
                element.getAttribute('aria-selected')

  let output = `${name}, ${role}`
  
  if (state) {
    output += `, ${state}`
  }

  const description = element.getAttribute('aria-describedby') || 
                     element.getAttribute('aria-description')
  
  if (description) {
    output += `, ${description}`
  }

  return output
}

// Helper function to get accessible name for an element
export function getAccessibleName(element: HTMLElement): string {
  return element.getAttribute('aria-label') || 
         element.getAttribute('aria-labelledby') || 
         element.textContent?.trim() || 
         'No accessible name'
}

// Helper function to get accessible description for an element
export function getAccessibleDescription(element: HTMLElement): string {
  return element.getAttribute('aria-describedby') || 
         element.getAttribute('aria-description') || 
         ''
} 