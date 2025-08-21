import axe, { Result } from 'axe-core'

export interface AccessibilityResult {
  violations: Result[]
  passes: Result[]
  inapplicable: Result[]
  incomplete: Result[]
  timestamp: string
  url: string
}

export async function runAccessibilityAudit(element?: HTMLElement): Promise<AccessibilityResult> {
  try {
    const context = element ? element : document
    const results = await axe.run(context, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'best-practice']
      },
      rules: {
        'color-contrast': { enabled: true },
        'landmark-one-main': { enabled: true },
        'page-has-heading-one': { enabled: true },
        'region': { enabled: true },
        'skip-link': { enabled: true }
      }
    })

    return {
      violations: results.violations,
      passes: results.passes,
      inapplicable: results.inapplicable,
      incomplete: results.incomplete,
      timestamp: new Date().toISOString(),
      url: window.location.href
    }
  } catch (error) {
    console.error('Accessibility audit failed:', error)
    throw error
  }
}

export function getWCAGLevel(violation: Result): 'A' | 'AA' | 'AAA' {
  if (violation.tags.includes('wcag2aaa')) return 'AAA'
  if (violation.tags.includes('wcag2aa')) return 'AA'
  return 'A'
}

export function getImpactColor(impact: string | null | undefined): string {
  switch (impact) {
    case 'critical': return 'text-red-600'
    case 'serious': return 'text-orange-600'
    case 'moderate': return 'text-yellow-600'
    case 'minor': return 'text-blue-600'
    default: return 'text-gray-600'
  }
}

export function getImpactIcon(impact: string | null | undefined): string {
  switch (impact) {
    case 'critical': return '🚨'
    case 'serious': return '⚠️'
    case 'moderate': return '⚡'
    case 'minor': return 'ℹ️'
    default: return '💡'
  }
}

export function formatAccessibilityTree(element: HTMLElement): string {
  const walker = document.createTreeWalker(
    element,
    NodeFilter.SHOW_ELEMENT,
    {
      acceptNode: (node) => {
        const el = node as HTMLElement
        if (el.getAttribute('aria-hidden') === 'true') {
          return NodeFilter.FILTER_REJECT
        }
        return NodeFilter.FILTER_ACCEPT
      }
    }
  )

  let tree = ''
  let depth = 0
  let node: Node | null

  while (node = walker.nextNode()) {
    const el = node as HTMLElement
    const role = el.getAttribute('role') || el.tagName.toLowerCase()
    const name = el.getAttribute('aria-label') || 
                 el.getAttribute('aria-labelledby') || 
                 el.textContent?.trim().substring(0, 50) || 
                 'No accessible name'
    
    tree += `${'  '.repeat(depth)}${role}: "${name}"\n`
    
    if (el.children.length > 0) {
      depth++
    } else {
      while (depth > 0 && !walker.nextNode()) {
        depth--
      }
    }
  }

  return tree
} 