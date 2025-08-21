export interface WCAGSuccessCriterion {
  id: string
  name: string
  level: 'A' | 'AA' | 'AAA'
  description: string
  url: string
  techniques: string[]
}

export interface PatternWCAGMapping {
  pattern: string
  criteria: WCAGSuccessCriterion[]
  violations: string[]
  recommendations: string[]
}

export const WCAG_CRITERIA: Record<string, WCAGSuccessCriterion> = {
  '1.1.1': {
    id: '1.1.1',
    name: 'Non-text Content',
    level: 'A',
    description: 'All non-text content that is presented to the user has a text alternative that serves the equivalent purpose.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/non-text-content.html',
    techniques: ['G94', 'H37', 'H67']
  },
  '1.3.1': {
    id: '1.3.1',
    name: 'Info and Relationships',
    level: 'A',
    description: 'Information, structure, and relationships conveyed through presentation can be programmatically determined or are available in text.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html',
    techniques: ['H42', 'H48', 'G115']
  },
  '1.3.2': {
    id: '1.3.2',
    name: 'Meaningful Sequence',
    level: 'A',
    description: 'When the sequence in which content is presented affects its meaning, a correct reading sequence can be programmatically determined.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/meaningful-sequence.html',
    techniques: ['H34', 'H56', 'C27']
  },
  '2.1.1': {
    id: '2.1.1',
    name: 'Keyboard',
    level: 'A',
    description: 'All functionality of the content is operable through a keyboard interface without requiring specific timings for individual keystrokes.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html',
    techniques: ['G90', 'H91', 'F54']
  },
  '2.1.2': {
    id: '2.1.2',
    name: 'No Keyboard Trap',
    level: 'A',
    description: 'If keyboard focus can be moved to a component of the page using a keyboard interface, then focus can be moved away from that component using only a keyboard interface.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/no-keyboard-trap.html',
    techniques: ['F10', 'F11', 'F12']
  },
  '2.4.1': {
    id: '2.4.1',
    name: 'Bypass Blocks',
    level: 'A',
    description: 'A mechanism is available to bypass blocks of content that are repeated on multiple Web pages.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/bypass-blocks.html',
    techniques: ['G1', 'H69', 'G123']
  },
  '2.4.3': {
    id: '2.4.3',
    name: 'Focus Order',
    level: 'A',
    description: 'If a Web page can be navigated sequentially and the navigation sequences affect meaning or operation, focusable components receive focus in an order that preserves meaning and operability.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/focus-order.html',
    techniques: ['G59', 'H4', 'C27']
  },
  '2.4.4': {
    id: '2.4.4',
    name: 'Link Purpose (In Context)',
    level: 'A',
    description: 'The purpose of each link can be determined from the link text alone or from the link text together with its programmatically determined link context.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/link-purpose-in-context.html',
    techniques: ['G91', 'H30', 'H24']
  },
  '2.4.6': {
    id: '2.4.6',
    name: 'Headings and Labels',
    level: 'AA',
    description: 'Headings and labels describe topic or purpose.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html',
    techniques: ['G130', 'G131', 'H42']
  },
  '2.4.7': {
    id: '2.4.7',
    name: 'Focus Visible',
    level: 'AA',
    description: 'Any keyboard operable user interface has a mode of operation where the keyboard focus indicator is visible.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html',
    techniques: ['G149', 'C15', 'G165']
  },
  '3.2.1': {
    id: '3.2.1',
    name: 'On Focus',
    level: 'A',
    description: 'When any user interface component receives focus, it does not initiate a change of context.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/on-focus.html',
    techniques: ['G107', 'H32', 'H84']
  },
  '3.2.2': {
    id: '3.2.2',
    name: 'On Input',
    level: 'A',
    description: 'Changing the setting of any user interface component does not automatically cause a change of context unless the user has been advised of the behavior before using the component.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/on-input.html',
    techniques: ['G80', 'H32', 'H84']
  },
  '4.1.1': {
    id: '4.1.1',
    name: 'Parsing',
    level: 'A',
    description: 'In content implemented using markup languages, elements have complete start and end tags, elements are nested according to their specifications, elements do not contain duplicate attributes, and any IDs are unique.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/parsing.html',
    techniques: ['G134', 'H74', 'H75']
  },
  '4.1.2': {
    id: '4.1.2',
    name: 'Name, Role, Value',
    level: 'A',
    description: 'For all user interface components (including but not limited to: form elements, links and components generated by scripts), the name and role can be programmatically determined; states, properties, and values that can be set by the user can be programmatically set; and notification of changes to these items is available to user agents, including assistive technologies.',
    url: 'https://www.w3.org/WAI/WCAG21/Understanding/name-role-value.html',
    techniques: ['G108', 'H91', 'ARIA14']
  }
}

export const PATTERN_WCAG_MAPPINGS: Record<string, PatternWCAGMapping> = {
  'modal': {
    pattern: 'Modal Dialog',
    criteria: [
      WCAG_CRITERIA['2.1.1'], // Keyboard
      WCAG_CRITERIA['2.1.2'], // No Keyboard Trap
      WCAG_CRITERIA['2.4.3'], // Focus Order
      WCAG_CRITERIA['2.4.7'], // Focus Visible
      WCAG_CRITERIA['3.2.1'], // On Focus
      WCAG_CRITERIA['4.1.2']  // Name, Role, Value
    ],
    violations: [
      'Modal not announced to screen readers',
      'Focus not trapped within modal',
      'No escape mechanism',
      'Missing accessible name',
      'Focus not returned to trigger element'
    ],
    recommendations: [
      'Use role="dialog" or role="alertdialog"',
      'Set aria-modal="true"',
      'Provide aria-labelledby or aria-label',
      'Trap focus within modal',
      'Handle Escape key to close',
      'Return focus to trigger element'
    ]
  },
  'accordion': {
    pattern: 'Accordion',
    criteria: [
      WCAG_CRITERIA['1.3.1'], // Info and Relationships
      WCAG_CRITERIA['2.1.1'], // Keyboard
      WCAG_CRITERIA['2.4.3'], // Focus Order
      WCAG_CRITERIA['2.4.7'], // Focus Visible
      WCAG_CRITERIA['4.1.2']  // Name, Role, Value
    ],
    violations: [
      'Expanded state not announced',
      'No keyboard support',
      'Missing heading structure',
      'No accessible name for trigger'
    ],
    recommendations: [
      'Use aria-expanded to indicate state',
      'Support Enter and Space keys',
      'Use proper heading hierarchy',
      'Provide accessible name for trigger'
    ]
  },
  'tabs': {
    pattern: 'Tabs',
    criteria: [
      WCAG_CRITERIA['1.3.1'], // Info and Relationships
      WCAG_CRITERIA['2.1.1'], // Keyboard
      WCAG_CRITERIA['2.4.3'], // Focus Order
      WCAG_CRITERIA['2.4.7'], // Focus Visible
      WCAG_CRITERIA['4.1.2']  // Name, Role, Value
    ],
    violations: [
      'Tab role not properly implemented',
      'Selected state not announced',
      'No keyboard navigation',
      'Missing tablist role'
    ],
    recommendations: [
      'Use role="tab" for tab buttons',
      'Use role="tablist" for container',
      'Use role="tabpanel" for content',
      'Support arrow key navigation',
      'Announce selected state'
    ]
  },
  'forms': {
    pattern: 'Forms',
    criteria: [
      WCAG_CRITERIA['1.3.1'], // Info and Relationships
      WCAG_CRITERIA['2.1.1'], // Keyboard
      WCAG_CRITERIA['2.4.4'], // Link Purpose
      WCAG_CRITERIA['3.2.1'], // On Focus
      WCAG_CRITERIA['3.2.2'], // On Input
      WCAG_CRITERIA['4.1.1'], // Parsing
      WCAG_CRITERIA['4.1.2']  // Name, Role, Value
    ],
    violations: [
      'Missing form labels',
      'No error announcements',
      'No fieldset for groups',
      'Missing required field indicators'
    ],
    recommendations: [
      'Use <label> or aria-label',
      'Group related fields with <fieldset>',
      'Announce errors with aria-describedby',
      'Indicate required fields',
      'Provide clear error messages'
    ]
  }
}

export function getWCAGCriteriaForPattern(pattern: string): WCAGSuccessCriterion[] {
  return PATTERN_WCAG_MAPPINGS[pattern]?.criteria || []
}

export function getWCAGViolationsForPattern(pattern: string): string[] {
  return PATTERN_WCAG_MAPPINGS[pattern]?.violations || []
}

export function getWCAGRecommendationsForPattern(pattern: string): string[] {
  return PATTERN_WCAG_MAPPINGS[pattern]?.recommendations || []
}

export function getWCAGLevelColor(level: 'A' | 'AA' | 'AAA'): string {
  switch (level) {
    case 'A': return 'text-green-600'
    case 'AA': return 'text-blue-600'
    case 'AAA': return 'text-purple-600'
    default: return 'text-gray-600'
  }
}

export function getWCAGLevelBadge(level: 'A' | 'AA' | 'AAA'): string {
  switch (level) {
    case 'A': return 'bg-green-100 text-green-800'
    case 'AA': return 'bg-blue-100 text-blue-800'
    case 'AAA': return 'bg-purple-100 text-purple-800'
    default: return 'bg-gray-100 text-gray-800'
  }
} 