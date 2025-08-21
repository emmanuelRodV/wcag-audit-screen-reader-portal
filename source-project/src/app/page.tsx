'use client'

import React from 'react'
import Link from 'next/link'
import { Toggle } from '@/components/common/Toggle'
import { Tabs } from '@/components/common/Tabs'
import { useViewMode } from '@/context/A11yContext'
import { useUIPreferences } from '@/context/A11yContext'
import { useSpeechSimulation } from '@/context/A11yContext'

const patterns = [
  {
    id: 'modal',
    name: 'Modal Dialog',
    description: 'Learn about accessible modal dialogs with proper focus management',
    href: '/modal'
  },
  {
    id: 'accordion',
    name: 'Accordion',
    description: 'Understand accordion patterns with proper ARIA attributes',
    href: '/accordion'
  },
  {
    id: 'tabs',
    name: 'Tabs',
    description: 'Explore accessible tab interfaces with keyboard navigation',
    href: '/tabs'
  },
  {
    id: 'forms',
    name: 'Forms',
    description: 'Master accessible form design with proper labels and validation',
    href: '/forms'
  },
  {
    id: 'navigation',
    name: 'Navigation Menu',
    description: 'Learn about accessible navigation patterns',
    href: '/navigation'
  },
  {
    id: 'carousel',
    name: 'Carousel',
    description: 'Understand accessible carousel implementations',
    href: '/carousel'
  }
]

export default function HomePage() {
  const { viewMode, setViewMode } = useViewMode()
  const { darkMode, setDarkMode, contrastMode, setContrastMode } = useUIPreferences()
  const { speechEnabled, setSpeechEnabled } = useSpeechSimulation()

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-4">Welcome to Screen Reader Demo Portal</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
              This educational tool helps developers and designers understand web accessibility 
              through hands-on examples. Compare accessible (good) vs inaccessible (bad) 
              implementations in real-time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">✅ Good Examples</h3>
                <p className="text-green-700 dark:text-green-300 text-sm">
                  Proper ARIA attributes, keyboard navigation, focus management, and semantic HTML.
                </p>
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <h3 className="font-semibold text-red-800 dark:text-red-200 mb-2">❌ Bad Examples</h3>
                <p className="text-red-700 dark:text-red-300 text-sm">
                  Missing accessibility features, poor keyboard support, and non-semantic markup.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Available Patterns</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {patterns.map((pattern) => (
                <Link
                  key={pattern.id}
                  href={pattern.href}
                  className="block p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
                >
                  <h4 className="font-semibold mb-2">{pattern.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {pattern.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'settings',
      label: 'Accessibility Settings',
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">View Mode</h3>
            <div className="flex items-center space-x-4">
              <Toggle
                label="Show Bad Examples"
                checked={viewMode === 'bad'}
                onChange={(checked) => setViewMode(checked ? 'bad' : 'good')}
                description="Toggle between accessible and inaccessible implementations"
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Display Preferences</h3>
            <div className="space-y-4">
              <Toggle
                label="Dark Mode"
                checked={darkMode}
                onChange={setDarkMode}
                description="Switch between light and dark themes"
              />
              <div>
                <label className="block text-sm font-medium mb-2">Contrast Mode</label>
                <select
                  value={contrastMode}
                  onChange={(e) => setContrastMode(e.target.value as 'normal' | 'high')}
                  className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                >
                  <option value="normal">Normal</option>
                  <option value="high">High Contrast</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Screen Reader Simulation</h3>
            <Toggle
              label="Enable Speech Synthesis"
              checked={speechEnabled}
              onChange={setSpeechEnabled}
              description="Simulate screen reader announcements (requires browser support)"
            />
          </div>
        </div>
      )
    },
    {
      id: 'resources',
      label: 'Resources',
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">WCAG Guidelines</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="https://www.w3.org/WAI/WCAG21/quickref/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  WCAG 2.1 Quick Reference
                </a>
              </li>
              <li>
                <a 
                  href="https://www.w3.org/WAI/ARIA/apg/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  ARIA Authoring Practices Guide
                </a>
              </li>
              <li>
                <a 
                  href="https://www.w3.org/WAI/tutorials/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Web Accessibility Tutorials
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Testing Tools</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="https://dequeuniversity.com/rules/axe/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  axe DevTools
                </a>
              </li>
              <li>
                <a 
                  href="https://www.nvaccess.org/about-nvda/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  NVDA Screen Reader
                </a>
              </li>
              <li>
                <a 
                  href="https://www.apple.com/accessibility/vision/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  VoiceOver (macOS/iOS)
                </a>
              </li>
            </ul>
          </div>
        </div>
      )
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">
          Screen Reader Demo Portal
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Interactive learning platform for web accessibility
        </p>
      </div>

      <Tabs 
        tabs={tabs} 
        defaultTab="overview"
      />

      <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
          💡 Pro Tip
        </h3>
        <p className="text-blue-700 dark:text-blue-300">
          Use the Tab key to navigate through interactive elements and experience 
          the difference between accessible and inaccessible implementations.
        </p>
      </div>
    </div>
  )
}
