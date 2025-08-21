export interface FocusPath {
  element: HTMLElement
  timestamp: number
  accessibleName: string
  role: string
}

export class FocusTracker {
  private focusPath: FocusPath[] = []
  private isTracking = false
  private listeners: Set<(path: FocusPath[]) => void> = new Set()

  startTracking() {
    if (this.isTracking) return
    
    this.isTracking = true
    this.focusPath = []
    
    document.addEventListener('focusin', this.handleFocusIn)
    document.addEventListener('keydown', this.handleKeydown)
  }

  stopTracking() {
    if (!this.isTracking) return
    
    this.isTracking = false
    document.removeEventListener('focusin', this.handleFocusIn)
    document.removeEventListener('keydown', this.handleKeydown)
  }

  private handleFocusIn = (event: FocusEvent) => {
    const target = event.target as HTMLElement
    if (!target) return

    const focusPath: FocusPath = {
      element: target,
      timestamp: Date.now(),
      accessibleName: this.getAccessibleName(target),
      role: this.getRole(target)
    }

    this.focusPath.push(focusPath)
    this.notifyListeners()
  }

  private handleKeydown = (event: KeyboardEvent) => {
    // Track navigation keys
    const navigationKeys = ['Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Space']
    if (navigationKeys.includes(event.key)) {
      // Focus path will be updated by focusin event
    }
  }

  private getAccessibleName(element: HTMLElement): string {
    return element.getAttribute('aria-label') || 
           element.getAttribute('aria-labelledby') || 
           element.textContent?.trim() || 
           'No accessible name'
  }

  private getRole(element: HTMLElement): string {
    return element.getAttribute('role') || element.tagName.toLowerCase()
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener([...this.focusPath]))
  }

  subscribe(listener: (path: FocusPath[]) => void) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  getFocusPath(): FocusPath[] {
    return [...this.focusPath]
  }

  clear() {
    this.focusPath = []
    this.notifyListeners()
  }
}

// Global focus tracker instance
export const focusTracker = new FocusTracker()

// Helper function to visualize tab order
export function getTabOrder(element: HTMLElement): HTMLElement[] {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"]), [contenteditable]'
  )
  
  return Array.from(focusableElements as NodeListOf<HTMLElement>)
    .filter(el => !(el as HTMLButtonElement | HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement).disabled && el.offsetParent !== null) // Visible and enabled
    .sort((a, b) => {
      const tabIndexA = parseInt(a.getAttribute('tabindex') || '0')
      const tabIndexB = parseInt(b.getAttribute('tabindex') || '0')
      return tabIndexA - tabIndexB
    })
}

// Helper function to check if focus is trapped
export function isFocusTrapped(container: HTMLElement): boolean {
  const focusableElements = getTabOrder(container)
  if (focusableElements.length === 0) return false

  const firstElement = focusableElements[0]
  const lastElement = focusableElements[focusableElements.length - 1]

  // Check if focus wraps around
  return firstElement === lastElement || 
         (document.activeElement === firstElement && 
          document.activeElement === lastElement)
}

// Helper function to get focus indicators
export function getFocusIndicators(element: HTMLElement): string[] {
  const indicators: string[] = []
  
  if (element.style.outline !== 'none') {
    indicators.push('outline')
  }
  
  if (element.style.boxShadow && element.style.boxShadow !== 'none') {
    indicators.push('box-shadow')
  }
  
  if (element.style.border && element.style.border !== 'none') {
    indicators.push('border')
  }
  
  return indicators
}

// Helper function to simulate keyboard navigation
export function simulateKeyboardNavigation(
  currentElement: HTMLElement, 
  direction: 'next' | 'previous'
): HTMLElement | null {
  const container = currentElement.closest('[role="dialog"], [role="menu"], body') as HTMLElement
  const focusableElements = getTabOrder(container)
  
  if (focusableElements.length === 0) return null
  
  const currentIndex = focusableElements.indexOf(currentElement)
  if (currentIndex === -1) return null
  
  let nextIndex: number
  
  if (direction === 'next') {
    nextIndex = currentIndex + 1
    if (nextIndex >= focusableElements.length) {
      nextIndex = 0 // Wrap around
    }
  } else {
    nextIndex = currentIndex - 1
    if (nextIndex < 0) {
      nextIndex = focusableElements.length - 1 // Wrap around
    }
  }
  
  return focusableElements[nextIndex]
} 