'use client'

import React from 'react'
import * as RadixTabs from '@radix-ui/react-tabs'

interface TabsPatternProps {
  variant?: 'good' | 'bad'
}

export const TabsPattern: React.FC<TabsPatternProps> = ({ variant = 'good' }) => {
  // State declared unconditionally to satisfy React rules of hooks
  const [active, setActive] = React.useState(0)

  if (variant === 'bad') {
    // Inaccessible tabs – no roles, no keyboard support
    return (
      <div>
        <div className="flex space-x-2 mb-4">
          {['Tab 1', 'Tab 2', 'Tab 3'].map((label, idx) => (
            <button key={idx} className="px-3 py-2 border" onClick={() => setActive(idx)}>
              {label}
            </button>
          ))}
        </div>
        <div>Content for tab {active + 1}</div>
      </div>
    )
  }

  // Accessible tabs using Radix UI
  return (
    <RadixTabs.Root defaultValue="tab1" className="w-full max-w-md">
      <RadixTabs.List aria-label="Sample tabs" className="flex border-b">
        <RadixTabs.Trigger value="tab1" className="px-3 py-2 data-[state=active]:border-b-2 data-[state=active]:border-blue-500">Tab 1</RadixTabs.Trigger>
        <RadixTabs.Trigger value="tab2" className="px-3 py-2 data-[state=active]:border-b-2 data-[state=active]:border-blue-500">Tab 2</RadixTabs.Trigger>
        <RadixTabs.Trigger value="tab3" className="px-3 py-2 data-[state=active]:border-b-2 data-[state=active]:border-blue-500">Tab 3</RadixTabs.Trigger>
      </RadixTabs.List>
      <RadixTabs.Content value="tab1" className="p-4">
        Accessible tab panel 1
      </RadixTabs.Content>
      <RadixTabs.Content value="tab2" className="p-4">
        Accessible tab panel 2
      </RadixTabs.Content>
      <RadixTabs.Content value="tab3" className="p-4">
        Accessible tab panel 3
      </RadixTabs.Content>
    </RadixTabs.Root>
  )
} 