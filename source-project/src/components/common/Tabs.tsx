'use client'

import React from 'react'
import { cn } from '@/utils/cn'

interface Tab {
  id: string
  label: string
  content: React.ReactNode
  disabled?: boolean
}

interface TabsProps {
  tabs: Tab[]
  defaultTab?: string
  className?: string
  onChange?: (tabId: string) => void
}

export const Tabs: React.FC<TabsProps> = ({ 
  tabs, 
  defaultTab, 
  className,
  onChange 
}) => {
  const [activeTab, setActiveTab] = React.useState(defaultTab || tabs[0]?.id)
  // state to track which tab is currently focused via keyboard (not strictly needed for functionality)
  // removed to satisfy linter for unused variables.

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId)
    onChange?.(tabId)
  }

  const handleKeyDown = (event: React.KeyboardEvent, tabId: string) => {
    const currentIndex = tabs.findIndex(tab => tab.id === tabId)
    
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault()
        const prevIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1
        const prevTab = tabs[prevIndex]
        if (!prevTab.disabled) {
          setActiveTab(prevTab.id)
          onChange?.(prevTab.id)
        }
        break
      case 'ArrowRight':
        event.preventDefault()
        const nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0
        const nextTab = tabs[nextIndex]
        if (!nextTab.disabled) {
          setActiveTab(nextTab.id)
          onChange?.(nextTab.id)
        }
        break
      case 'Home':
        event.preventDefault()
        const firstTab = tabs[0]
        if (!firstTab.disabled) {
          setActiveTab(firstTab.id)
          onChange?.(firstTab.id)
        }
        break
      case 'End':
        event.preventDefault()
        const lastTab = tabs[tabs.length - 1]
        if (!lastTab.disabled) {
          setActiveTab(lastTab.id)
          onChange?.(lastTab.id)
        }
        break
    }
  }

  const activeTabContent = tabs.find(tab => tab.id === activeTab)?.content

  return (
    <div className={cn('w-full', className)}>
      <div 
        role="tablist" 
        aria-label="Tabs"
        className="flex border-b border-gray-200 dark:border-gray-700"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            aria-disabled={tab.disabled}
            tabIndex={activeTab === tab.id ? 0 : -1}
            disabled={tab.disabled}
            className={cn(
              'px-4 py-2 text-sm font-medium border-b-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300',
              tab.disabled && 'opacity-50 cursor-not-allowed'
            )}
            onClick={() => !tab.disabled && handleTabClick(tab.id)}
            onKeyDown={(e) => !tab.disabled && handleKeyDown(e, tab.id)}
            /* focus styles are handled with ring utilities */
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div 
        role="tabpanel" 
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="mt-4"
      >
        {activeTabContent}
      </div>
    </div>
  )
} 