'use client'

import React from 'react'
import { cn } from '@/utils/cn'
import { useUIPreferences } from '@/context/A11yContext'

interface LayoutProps {
  children: React.ReactNode
  className?: string
}

export const Layout: React.FC<LayoutProps> = ({ children, className }) => {
  const { darkMode, contrastMode } = useUIPreferences()

  React.useEffect(() => {
    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    // Apply high contrast mode
    if (contrastMode === 'high') {
      document.documentElement.classList.add('high-contrast')
    } else {
      document.documentElement.classList.remove('high-contrast')
    }
  }, [darkMode, contrastMode])

  return (
    <div className={cn(
      'min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors',
      contrastMode === 'high' && 'high-contrast',
      className
    )}>
      <a 
        href="/" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50"
      >
        Skip to main content
      </a>
      
      <header 
        role="banner" 
        className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold">
              Screen Reader Demo Portal
            </h1>
            <nav role="navigation" aria-label="Main navigation">
              {/* Navigation will be added here */}
            </nav>
          </div>
        </div>
      </header>

      <main id="main-content" role="main" className="flex-1">
        {children}
      </main>

      <footer 
        role="contentinfo" 
        className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-500 dark:text-gray-400">
            <p>
              Screen Reader Demo Portal - Educational tool for accessibility learning
            </p>
            <p className="mt-2">
              Built with Next.js, Tailwind CSS, and axe-core
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// High contrast mode styles
const highContrastStyles = `
  .high-contrast {
    --tw-bg-opacity: 1;
    background-color: rgb(0 0 0 / var(--tw-bg-opacity));
    color: rgb(255 255 255 / var(--tw-text-opacity));
  }
  
  .high-contrast * {
    border-color: rgb(255 255 255 / var(--tw-border-opacity)) !important;
  }
  
  .high-contrast a {
    color: rgb(255 255 0 / var(--tw-text-opacity)) !important;
  }
  
  .high-contrast button:focus,
  .high-contrast input:focus,
  .high-contrast select:focus,
  .high-contrast textarea:focus {
    outline: 2px solid rgb(0 255 0) !important;
    outline-offset: 2px !important;
  }
`

// Inject high contrast styles
if (typeof document !== 'undefined') {
  const style = document.createElement('style')
  style.textContent = highContrastStyles
  document.head.appendChild(style)
} 